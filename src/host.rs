use crate::{
    Result,
    lnbits::extension::{host as wit, utils_lightning as lightning},
};
use serde::{Serialize, de::DeserializeOwned};
use serde_json::{Value, json};

pub fn id(prefix: &str) -> String {
    wit::random_id(&wit::RandomIdRequest {
        prefix: prefix.into(),
    })
    .id
}

pub fn now() -> u64 {
    wit::now().timestamp
}

pub fn get<T: DeserializeOwned>(table: &str, id: &str) -> Result<T> {
    get_in(table, id, None)
}

pub fn get_in<T: DeserializeOwned>(table: &str, id: &str, tx_id: Option<&str>) -> Result<T> {
    lookup(table, id, tx_id)?.ok_or("Record not found.")
}
pub fn lookup<T: DeserializeOwned>(
    table: &str,
    id: &str,
    tx_id: Option<&str>,
) -> Result<Option<T>> {
    let row = wit::storage_get(&wit::StorageGetRequest {
        tx_id: tx_id.map(str::to_owned),
        table: table.into(),
        id: id.into(),
    });
    row.data_json
        .map(|data| serde_json::from_str(&data).map_err(|_| "Invalid stored row."))
        .transpose()
}

pub fn set(table: &str, row: &impl Serialize) -> Result<()> {
    set_in(table, row, None)
}

pub fn set_in(table: &str, row: &impl Serialize, tx_id: Option<&str>) -> Result<()> {
    let data_json = serde_json::to_string(row).map_err(|_| "Invalid row.")?;
    if !wit::storage_set(&wit::StorageSetRequest {
        tx_id: tx_id.map(str::to_owned),
        table: table.into(),
        data_json,
    })
    .ok
    {
        return Err("Could not save record.");
    }
    Ok(())
}

pub fn remove(table: &str, id: &str) -> Result<()> {
    remove_in(table, id, None)
}

pub fn remove_in(table: &str, id: &str, tx_id: Option<&str>) -> Result<()> {
    if !wit::storage_delete(&wit::StorageDeleteRequest {
        tx_id: tx_id.map(str::to_owned),
        table: table.into(),
        id: id.into(),
    })
    .ok
    {
        return Err("Could not delete record.");
    }
    Ok(())
}

pub fn list<T: DeserializeOwned>(table: &str, filters: Value) -> Result<Vec<T>> {
    list_in(table, filters, None)
}

pub fn list_in<T: DeserializeOwned>(
    table: &str,
    filters: Value,
    tx_id: Option<&str>,
) -> Result<Vec<T>> {
    let mut rows = Vec::new();
    loop {
        let page = wit::storage_get_paginated(&wit::StoragePaginatedRequest {
            tx_id: tx_id.map(str::to_owned),
            table: table.into(),
            filters_json: filters.to_string(),
            search: String::new(),
            search_fields: vec![],
            sort_by: "id".into(),
            descending: false,
            limit: 200,
            offset: rows.len() as u32,
        });
        let batch: Vec<T> = serde_json::from_str(&page.rows_json).map_err(|_| "Invalid page.")?;
        let empty = batch.is_empty();
        rows.extend(batch);
        if rows.len() as u64 >= page.total {
            return Ok(rows);
        }
        if empty {
            return Err("Incomplete page.");
        }
    }
}

pub fn wallets() -> Vec<Value> {
    wit::list_user_wallets(&wit::WalletsRequest { wallet_type: None })
        .wallets
        .into_iter()
        .filter(|w| {
            w.receiving_ready && matches!(w.wallet_type.as_str(), "lightning" | "lightning-shared")
        })
        .map(|w| json!({"value":w.id,"label":w.name}))
        .collect()
}

pub fn invoice(
    source: &str,
    amount: u64,
    currency: &str,
    memo: &str,
) -> Result<(String, String, u64)> {
    let inv = wit::create_invoice_public(&wit::InvoicePublicRequest {
        source_id: source.into(),
        amount: amount as f64,
        currency: currency.into(),
        memo: memo.into(),
        extra: vec![],
        description_hash: None,
        unhashed_description: None,
    });
    let msat = lightning::invoice_amount_msat(&lightning::Bolt11Request {
        bolt11: inv.payment_request.clone(),
    })
    .amount_msat
    .filter(|n| *n > 0 && *n <= i64::MAX as u64)
    .ok_or("Missing invoice amount.")?;
    if currency == "sat" && Some(msat) != amount.checked_mul(1000) {
        return Err("Invoice amount mismatch.");
    }
    Ok((inv.payment_hash, inv.payment_request, msat))
}

pub fn status(hash: &str, source: &str) -> wit::InvoiceStatusResponse {
    wit::invoice_status(&wit::InvoiceStatusRequest {
        payment_hash: hash.into(),
        source_id: source.into(),
    })
}

pub fn transaction<T>(op: impl FnOnce(&str) -> Result<T>) -> Result<T> {
    let tx = wit::storage_start_transaction();
    match op(&tx.tx_id) {
        Ok(value) if wit::storage_commit_transaction(&tx).ok => Ok(value),
        Ok(_) => Err("Storage commit failed."),
        Err(error) => {
            wit::storage_rollback_transaction(&tx);
            Err(error)
        }
    }
}
