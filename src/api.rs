use crate::{
    Result, host::*, lnbits::extension::utils_currencies::list_currencies, model::*, parse,
};
use serde_json::{Value, json};

pub fn options(_: Value) -> Result {
    Ok(json!({"wallets":wallets(),"currencies":list_currencies().currencies}))
}

pub fn schedules(v: Value) -> Result {
    let filters = if let Some(wallet) = v["wallet"].as_str() {
        json!({"wallet":wallet})
    } else {
        json!({})
    };
    Ok(Value::Array(
        list::<Schedule>("schedules", filters)?
            .iter()
            .map(|s| s.details(true))
            .collect(),
    ))
}
pub fn create_schedule(v: Value) -> Result {
    save(v, id("sch"))
}
pub fn update_schedule(v: Value) -> Result {
    let current = schedule(&v)?;
    save(v, current.id)
}
pub fn delete_schedule(v: Value) -> Result {
    let s = schedule(&v)?;
    let records = bookings(&s.id)?;
    for a in &records {
        if !a.paid && status(&a.id, &s.id).pending {
            return Err("Wait for pending invoices to settle or expire.");
        }
    }
    transaction(|tx| {
        let tx = Some(tx);
        let current: Schedule = get_in("schedules", &s.id, tx)?;
        current.verify_invoice_source(&s)?;
        let appointments = list_in::<Appointment>("appointments", json!({"schedule":s.id}), tx)?;
        // Both pages are sorted by ID. Only delete the invoices checked above.
        if !appointments
            .iter()
            .map(|a| &a.id)
            .eq(records.iter().map(|a| &a.id))
        {
            return Err("Bookings changed. Please try again.");
        }
        for a in appointments {
            remove_in("appointments", &a.id, tx)?;
        }
        for b in list_in::<Block>("blocks", json!({"schedule":s.id}), tx)? {
            remove_in("blocks", &b.id, tx)?;
        }
        remove_in("schedules", &s.id, tx)
    })?;
    Ok(Value::Null)
}
pub fn display(v: Value) -> Result {
    Ok(schedule(&v)?.details(false))
}
pub fn appointments(_: Value) -> Result {
    let mut all = list::<Appointment>("appointments", json!({}))?;
    for a in all.iter_mut().filter(|a| !a.paid) {
        reconcile(a)?;
    }
    Ok(json!(all))
}
pub fn book(v: Value) -> Result {
    let s = schedule(&v)?;
    let request: Request = parse(v)?;
    let created = now();
    s.validate_booking(&request, &blocks(&s.id)?, &bookings(&s.id)?, created)?;
    let (hash, pr, amount_msat) = invoice(&s.id, s.amount, &s.currency, &s.name)?;
    // The guest never exposes an invoice before its binding is durable.
    // The payment callback shares this owner's lock with this export.
    let a = Appointment {
        id: hash,
        request,
        wallet: s.wallet.clone(),
        amount_msat,
        created,
        paid: false,
    };
    transaction(|tx| {
        let tx = Some(tx);
        let current: Schedule = get_in("schedules", &s.id, tx)?;
        current.verify_invoice_source(&s)?;
        if lookup::<Appointment>("appointments", &a.id, tx)?.is_some() {
            return Err("Duplicate invoice.");
        }
        let blocks = list_in("blocks", json!({"schedule":s.id}), tx)?;
        let bookings = list_in("appointments", json!({"schedule":s.id}), tx)?;
        current.validate_booking(&a.request, &blocks, &bookings, now())?;
        set_in("appointments", &a, tx)
    })?;
    Ok(json!({"payment_hash":a.id,"payment_request":pr}))
}
pub fn purge(v: Value) -> Result {
    let s = schedule(&v)?;
    let now = now();
    let mut count = 0;
    for mut a in bookings(&s.id)?
        .into_iter()
        .filter(|a| !a.paid && now.saturating_sub(a.created) >= 86400)
    {
        if reconcile(&mut a)? {
            remove("appointments", &a.id)?;
            count += 1;
        }
    }
    Ok(json!({"purged":count}))
}
pub fn check(v: Value) -> Result {
    let mut a: Appointment = get("appointments", key(&v, "hash")?)?;
    if a.request.schedule != key(&v, "schedule")? {
        return Err("Appointment not found.");
    }
    if !a.paid {
        reconcile(&mut a)?;
    }
    Ok(json!({"paid":a.paid}))
}
pub fn slots(v: Value) -> Result {
    let s = schedule(&v)?;
    Ok(Value::Array(
        bookings(&s.id)?.iter().map(Appointment::slot).collect(),
    ))
}
pub fn block(v: Value) -> Result {
    let mut b: Block = parse(v)?;
    b.validate()?;
    b.id = id("block");
    transaction(|tx| {
        get_in::<Schedule>("schedules", &b.schedule, Some(tx))?;
        set_in("blocks", &b, Some(tx))
    })?;
    Ok(json!(b))
}
pub fn unavailable(v: Value) -> Result {
    let s = schedule(&v)?;
    Ok(json!(blocks(&s.id)?))
}
pub fn unblock(v: Value) -> Result {
    let s = schedule(&v)?;
    let b: Block = get("blocks", key(&v, "block")?)?;
    if b.schedule != s.id {
        return Err("Unavailable date not found.");
    }
    remove("blocks", &b.id)?;
    Ok(Value::Null)
}
pub fn record_payment(v: Value) -> Result {
    let mut a: Appointment = get("appointments", key(&v, "paymentHash")?)?;
    if v["extension"] != "timeslots"
        || v["status"] != "success"
        || v["pending"] != false
        || v["amount"] != a.amount_msat
        || v["walletId"] != a.wallet
        || v["extra"]["source_id"] != a.request.schedule
    {
        return Err("Unrelated payment event.");
    }
    if !a.paid {
        reconcile(&mut a)?;
    }
    Ok(json!({"paid":a.paid}))
}
fn save(v: Value, id: String) -> Result {
    let mut s: Schedule = parse(v)?;
    s.id = id;
    s.validate(&wallets(), &list_currencies().currencies)?;
    set("schedules", &s)?;
    Ok(s.details(true))
}
fn key<'a>(v: &'a Value, k: &str) -> Result<&'a str> {
    v[k].as_str()
        .filter(|s| !s.is_empty() && s.len() <= 128)
        .ok_or("Invalid identifier.")
}
fn schedule(v: &Value) -> Result<Schedule> {
    get("schedules", key(v, "schedule")?)
}
fn bookings(s: &str) -> Result<Vec<Appointment>> {
    list("appointments", json!({"schedule":s}))
}
fn blocks(s: &str) -> Result<Vec<Block>> {
    list("blocks", json!({"schedule":s}))
}
fn reconcile(a: &mut Appointment) -> Result<bool> {
    let inv = status(&a.id, &a.request.schedule);
    if a.accept(inv.paid, inv.pending, inv.failed, inv.amount_msat)? {
        set("appointments", a)?;
    }
    Ok(a.may_purge(inv.failed, inv.pending, now()))
}
