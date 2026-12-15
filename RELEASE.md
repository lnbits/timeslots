# Time Slots 0.1.1

A Rust WASM migration of [LNCalendar](https://github.com/lnbits/lncalendar). Set recurring hours, block dates, share a public calendar and collect a Lightning invoice per appointment. This is a fresh installation without Python data migration.

Approve the new ext.storage.transaction permission. Reservations recheck availability and the invoice source before returning a payment request. Deleting a schedule now removes its bookings and blocked dates in the same transaction.

Requires LNbits [dev 2b9cbbbd4a6a179c1669b3efc7d209251c32fa5d](https://github.com/lnbits/lnbits/commit/2b9cbbbd4a6a179c1669b3efc7d209251c32fa5d). The published v1.7.1 lacks the required host APIs. Download `timeslots-0.1.1.zip` and verify it against `SHA256SUMS` before installation.
