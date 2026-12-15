use crate::Result;
use chrono::{Datelike, Duration, NaiveDate, NaiveTime, Timelike};
use serde::{Deserialize, Serialize};
use serde_json::{Value, json};

#[derive(Serialize, Deserialize, Clone, PartialEq)]
pub struct Schedule {
    #[serde(default)]
    pub id: String,
    pub wallet: String,
    pub name: String,
    pub start_day: u8,
    pub end_day: u8,
    pub start_time: String,
    pub end_time: String,
    pub amount: u64,
    #[serde(default = "sat")]
    pub currency: String,
}
fn sat() -> String {
    "sat".into()
}

impl Schedule {
    pub fn validate(&self, wallets: &[Value], currencies: &[String]) -> Result<()> {
        if !wallets.iter().any(|w| w["value"] == self.wallet) {
            return Err("Select an owned receiving wallet.");
        }
        if self.name.trim().is_empty() || self.name.len() > 128 {
            return Err("Provide a schedule name of up to 128 bytes.");
        }
        if self.amount == 0 || self.amount > 2_100_000_000_000_000 {
            return Err("Invalid amount.");
        }
        if self.currency != "sat" && !currencies.contains(&self.currency) {
            return Err("Unsupported currency.");
        }
        if self.start_day > self.end_day || self.end_day > 6 {
            return Err("Invalid weekday range.");
        }
        if time(&self.start_time)? > time(&self.end_time)? {
            return Err("Invalid time range.");
        }
        Ok(())
    }

    pub fn details(&self, private: bool) -> Value {
        let mut v = json!({"id":self.id,"name":self.name,"start_day":self.start_day,"end_day":self.end_day,"start_time":self.start_time,"end_time":self.end_time,"amount":self.amount,"currency":self.currency,"available_days":(self.start_day..=self.end_day).collect::<Vec<_>>()});
        if private {
            v["wallet"] = self.wallet.clone().into()
        }
        v
    }

    pub fn verify_invoice_source(&self, original: &Schedule) -> Result<()> {
        if self != original {
            return Err("Schedule changed. Please select your slot again.");
        }
        Ok(())
    }

    pub fn validate_booking(
        &self,
        request: &Request,
        blocks: &[Block],
        appointments: &[Appointment],
        now: u64,
    ) -> Result<()> {
        if request.schedule != self.id
            || request.name.trim().is_empty()
            || request.name.len() > 128
            || request.info.len() > 2000
            || request.email.len() > 254
            || (!request.email.is_empty() && !request.email.contains('@'))
        {
            return Err("Provide a name and a valid optional email and message.");
        }
        let (day, slot) = request
            .start_time
            .split_once(' ')
            .ok_or("Select a day and a time.")?;
        let day = date(day)?;
        let slot = time(slot)?;
        let start = day.and_time(slot);
        let end = start + Duration::minutes(30);
        let weekday = day.weekday().num_days_from_monday() as u8;
        let first = time(&self.start_time)?;
        if !(self.start_day..=self.end_day).contains(&weekday)
            || slot < first
            || slot > time(&self.end_time)?
            || (slot - first).num_minutes() % 30 != 0
            || request.end_time != end.format("%Y/%m/%d %H:%M").to_string()
        {
            return Err("Select a valid 30-minute slot.");
        }
        // LNCalendar uses floating wall times. Reject dates that have already
        // passed in every time zone, even when bypassing browser validation.
        if start.and_utc().timestamp() + 12 * 3600 < now as i64 {
            return Err("This appointment is in the past.");
        }
        for block in blocks {
            if (date(&block.start_time)?..=date(&block.end_time)?).contains(&day) {
                return Err("Unavailable date.");
            }
        }
        for other in appointments {
            if other.request.start_time < request.end_time
                && other.request.end_time > request.start_time
            {
                return Err("Time slot is already booked.");
            }
        }
        Ok(())
    }
}

#[derive(Serialize, Deserialize)]
pub struct Block {
    #[serde(default)]
    pub id: String,
    pub schedule: String,
    pub start_time: String,
    #[serde(default)]
    pub end_time: String,
}
impl Block {
    pub fn validate(&mut self) -> Result<()> {
        if self.end_time.is_empty() {
            self.end_time = self.start_time.clone()
        }
        if date(&self.start_time)? > date(&self.end_time)? {
            return Err("End date is before the start.");
        }
        Ok(())
    }
}

#[derive(Serialize, Deserialize, Clone)]
pub struct Request {
    pub schedule: String,
    pub name: String,
    #[serde(default)]
    pub email: String,
    #[serde(default)]
    pub info: String,
    pub start_time: String,
    pub end_time: String,
}

#[derive(Serialize, Deserialize)]
pub struct Appointment {
    pub id: String,
    #[serde(flatten)]
    pub request: Request,
    pub wallet: String,
    pub amount_msat: u64,
    pub created: u64,
    pub paid: bool,
}
impl Appointment {
    pub fn accept(&mut self, paid: bool, pending: bool, failed: bool, amount: i64) -> Result<bool> {
        if self.paid || !paid {
            return Ok(false);
        }
        if pending || failed || amount <= 0 || amount as u64 != self.amount_msat {
            return Err("Inconsistent invoice status.");
        }
        self.paid = true;
        Ok(true)
    }
    pub fn may_purge(&self, failed: bool, pending: bool, now: u64) -> bool {
        !self.paid && failed && !pending && now.saturating_sub(self.created) >= 86400
    }
    pub fn slot(&self) -> Value {
        json!({"start_time":self.request.start_time,"end_time":self.request.end_time})
    }
}

fn date(s: &str) -> Result<NaiveDate> {
    let d = NaiveDate::parse_from_str(s, "%Y/%m/%d").map_err(|_| "Use YYYY/MM/DD.")?;
    if d.year() < 1970 || s.len() != 10 || d.format("%Y/%m/%d").to_string() != s {
        return Err("Invalid date.");
    }
    Ok(d)
}

fn time(s: &str) -> Result<NaiveTime> {
    let t = NaiveTime::parse_from_str(s, "%H:%M").map_err(|_| "Use HH:MM.")?;
    if s != format!("{:02}:{:02}", t.hour(), t.minute()) {
        return Err("Use HH:MM.");
    }
    Ok(t)
}
