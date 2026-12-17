# Time Slots 0.1.2

A Rust WASM migration of [LNCalendar](https://github.com/lnbits/lncalendar). Set recurring hours, block dates, share a public calendar and collect a Lightning invoice per appointment. This is a fresh installation without Python data migration.

Approve the ext.storage.transaction permission. Reservations recheck availability and the invoice source before returning a payment request. Deleting a schedule removes its bookings and blocked dates in the same transaction.

This patch raises the minimum LNbits version to **1.8.0-rc1** for atomic reservations and invoice status checks. Tested against core [b8e160f74](https://github.com/lnbits/lnbits/commit/b8e160f74de0118bc2e0e25f7b905000c059d0a8). Download `timeslots-0.1.2.zip` and verify it against `SHA256SUMS` before installation.
