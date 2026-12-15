use crate::{model::*, parse};
use serde_json::{Value, json};

fn schedule() -> Schedule {
    parse(json!({"id":"s","wallet":"alice","name":"Sessions","start_day":0,"end_day":6,"start_time":"09:00","end_time":"11:00","amount":42})).unwrap()
}
fn appointment() -> Appointment {
    parse(json!({"id":"hash","wallet":"alice","schedule":"s","name":"Guest","info":"Confidential","start_time":"2030/01/06 11:00","end_time":"2030/01/06 11:30","created":1000,"paid":false,"amount_msat":42000})).unwrap()
}
#[test]
fn check_owner_and_currency() {
    let mut s = schedule();
    assert!(s.validate(&[json!({"value":"bob"})], &[]).is_err());
    let wallets = [json!({"value":"alice"})];
    assert!(s.validate(&wallets, &[]).is_ok());
    s.currency = "EUR".into();
    assert!(s.validate(&wallets, &[]).is_err());
    assert!(s.validate(&wallets, &["EUR".into()]).is_ok());
    s.amount = 0;
    assert!(s.validate(&wallets, &["EUR".into()]).is_err());
}
#[test]
fn malformed_schedule() {
    let wallets = [json!({"value":"alice"})];
    for (key, value) in [
        ("start_time", json!("9:0")),
        ("end_time", json!("08:59")),
        ("end_day", json!(7)),
        ("name", json!(" ")),
        ("amount", json!(-1)),
        ("amount", json!(1.1)),
        ("amount", json!(null)),
    ] {
        let mut s = json!(schedule());
        s[key] = value;
        assert!(
            parse::<Schedule>(s)
                .and_then(|s| s.validate(&wallets, &[]))
                .is_err()
        )
    }
}
#[test]
fn sunday_last_slot_and_overlap() {
    let mut s = schedule();
    let req = appointment().request;
    assert!(s.validate_booking(&req, &[], &[], 0).is_ok());
    assert!(s.validate_booking(&req, &[], &[appointment()], 0).is_err());
    let mut shifted = appointment();
    shifted.request.start_time = "2030/01/06 10:45".into();
    shifted.request.end_time = "2030/01/06 11:15".into();
    assert!(s.validate_booking(&req, &[], &[shifted], 0).is_err());
    s.end_day = 5;
    assert!(s.validate_booking(&req, &[], &[], 0).is_err());
}
#[test]
fn invalid_dates_times_and_contact() {
    for (key, value) in [
        ("start_time", "2030/02/29 09:00"),
        ("start_time", "2030/01/06 09:10"),
        ("end_time", "2030/01/06 12:00"),
        ("email", "invalid"),
        ("schedule", "other"),
        ("name", ""),
    ] {
        let mut v = json!(appointment().request);
        v[key] = Value::from(value);
        assert!(
            schedule()
                .validate_booking(&parse(v).unwrap(), &[], &[], 0)
                .is_err()
        );
    }
    assert!(
        schedule()
            .validate_booking(&appointment().request, &[], &[], 2_000_000_000)
            .is_err()
    )
}
#[test]
fn single_day_and_range() {
    let mut block: Block = parse(json!({"schedule":"s","start_time":"2030/01/06"})).unwrap();
    block.validate().unwrap();
    assert_eq!(block.end_time, block.start_time);
    block.end_time = "2030/01/05".into();
    assert!(block.validate().is_err());
    block.end_time = "2030/01/10".into();
    assert!(
        schedule()
            .validate_booking(&appointment().request, &[block], &[], 0)
            .is_err()
    )
}
#[test]
fn safe_public_projection() {
    assert!(schedule().details(false).get("wallet").is_none());
    assert_eq!(schedule().details(true)["wallet"], "alice");
    assert_eq!(
        appointment().slot(),
        json!({"start_time":"2030/01/06 11:00","end_time":"2030/01/06 11:30"})
    )
}
#[test]
fn amount_pending_and_replay() {
    let mut a = appointment();
    assert!(!a.accept(false, true, false, 42000).unwrap());
    assert!(a.accept(true, true, false, 42000).is_err());
    assert!(a.accept(true, false, true, 42000).is_err());
    assert!(a.accept(true, false, false, 41999).is_err());
    assert!(a.accept(true, false, false, -42000).is_err());
    assert!(!a.paid);
    assert!(a.accept(true, false, false, 42000).unwrap());
    let mut reloaded: Appointment = parse(json!(a)).unwrap();
    assert!(!reloaded.accept(true, false, false, 42000).unwrap());
    assert!(reloaded.paid)
}
#[test]
fn failed_invoice_cleanup() {
    let mut a = appointment();
    assert!(!a.may_purge(true, false, 87399));
    assert!(a.may_purge(true, false, 87400));
    assert!(!a.may_purge(true, true, 87400));
    assert!(!a.may_purge(false, false, 87400));
    a.paid = true;
    assert!(!a.may_purge(true, false, 87400))
}

#[test]
fn booking_requires_the_same_schedule_after_invoice_creation() {
    let original = schedule();
    original.verify_invoice_source(&original).unwrap();
    for (field, value) in [
        ("id", json!("other")),
        ("amount", json!(43)),
        ("currency", json!("USD")),
        ("wallet", json!("bob")),
        ("end_time", json!("09:00")),
    ] {
        let mut changed = json!(original);
        changed[field] = value;
        let current: Schedule = parse(changed).unwrap();
        assert!(current.verify_invoice_source(&original).is_err());
    }
}
