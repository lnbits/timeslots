mod api;
mod host;
mod model;

use serde::de::DeserializeOwned;
use serde_json::{Value, json};
wit_bindgen::generate!({ path: "wasm/timeslots.wit", world: "timeslots", generate_all });
struct Extension;

type Result<T = Value> = std::result::Result<T, &'static str>;

fn parse<T: DeserializeOwned>(data: Value) -> Result<T> {
    serde_json::from_value(data).map_err(|_| "Invalid or missing parameters.")
}

fn run(input: String, f: fn(Value) -> Result) -> String {
    match serde_json::from_str::<Value>(&input)
        .map_err(|_| "Invalid JSON.")
        .and_then(f)
    {
        Ok(data) => json!({"ok":true,"data":data}),
        Err(error) => json!({"ok":false,"error":error}),
    }
    .to_string()
}

macro_rules! routes{
    ($($name:ident),*)=>{impl Guest for Extension{
        $(fn $name(input:String)->String{ run(input,api::$name) })*
    }};
}
routes!(
    options,
    schedules,
    create_schedule,
    update_schedule,
    delete_schedule,
    display,
    appointments,
    book,
    purge,
    check,
    slots,
    block,
    unavailable,
    unblock,
    record_payment
);
export!(Extension);

#[cfg(test)]
mod tests;
