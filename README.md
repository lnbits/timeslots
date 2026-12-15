# Time Slots

> This extension is a Rust WASM migration of the original [LNCalendar](https://github.com/lnbits/lncalendar) LNbits extension by Tiago Vasconcelos (talvasconcelos).

Create a recurring schedule, share a booking page and collect Lightning payments for 30-minute appointments. Manage unavailable dates and review bookings, messages and payment status in LNbits.

## Installation and compatibility

Use LNbits dev [2b9cbbbd4a6a179c1669b3efc7d209251c32fa5d](https://github.com/lnbits/lnbits/commit/2b9cbbbd4a6a179c1669b3efc7d209251c32fa5d), the earliest build verified here. Its version string is 1.7.1. **The published v1.7.1 lacks required APIs.** Use the pinned dev build until a stable release supports synchronized exports, owner context and source-scoped invoice status.

1. Download `timeslots-0.1.1.zip` and `SHA256SUMS` from the [release](https://github.com/lnbits/timeslots/releases/tag/v0.1.1). Run `sha256sum -c SHA256SUMS` in the same folder.
2. On the pinned LNbits build, extract the archive to the configured `LNBITS_WASM_EXTENSIONS_PATH` so it contains `timeslots/config.json`. Restart LNbits. If using a compatible WASM manifest, install through Extensions and approve the listed permissions instead.
3. Enable **Time Slots** for your user. This is a fresh installation with its own storage. It does not import Python extension data.

## Booking a time

In **New schedule**, select a receiving wallet, amount and currency, then choose the first and last weekdays and the first and last appointment starts. Share the public link from the schedule table. Use the calendar dialog for exceptions and booking details. Export schedules to CSV from the table.

Guests select a date and time, enter their name and optional contact information, then pay the invoice. The public page shows occupied times without personal details. Both the payment event and status check verify the specific invoice. Duplicate events leave confirmed bookings unchanged. A reservation with a failed invoice can be purged after 24 hours. An unresolved payment keeps its slot reserved.

Schedules use local wall times as in LNCalendar. Tell guests the applicable time zone. The calendar runs inside the LNbits sandbox, so the booking form scrolls inside the frame on phones and dialogs stay below the host header.

![Schedule dashboard](docs/timeslots-1440-admin.png)
![Public booking page](docs/timeslots-1440-public.png)
<img src="docs/timeslots-390-public.png" alt="Mobile booking page in dark mode" width="300">

## Permissions

| Permission | Purpose |
| --- | --- |
| `ext.storage.read`, `ext.storage.write` | Read and update the owner's schedules, blocked dates and bookings. |
| `ext.storage.transaction` | Reserve each slot with its invoice and delete schedules with their dependent records. |
| `wallet.list` | Select a receiving wallet owned by the schedule creator. |
| `utils.basic` | List currencies and check the amount encoded in invoices. |
| `wallet.create_invoice_public` | Create invoices using the wallet bound to the schedule. |
| `wallet.invoice_status` | Confirm a payment for that schedule and amount. |

## Development

Use Rust 1.96.1, Node.js 24, Python 3.12 and uv. Set `LNBITS_CORE_PATH` to a clean checkout of the above core commit. Set `LNBITS_REGISTRY_PATH` to a checkout of [lnbits-extensions-wasm](https://github.com/lnbits/lnbits-extensions-wasm/tree/f8fc89e69dd1ee6c6a90f42f33405ddf7cf25687) at f8fc89e69dd1ee6c6a90f42f33405ddf7cf25687. Use absolute paths.

```sh
rustup toolchain install 1.96.1 --profile minimal --component rustfmt,clippy --target wasm32-wasip2
export RUSTUP_TOOLCHAIN=1.96.1
(cd "$LNBITS_CORE_PATH" && uv sync --locked && npm ci && npx playwright install chromium)
export PYTHON="$LNBITS_CORE_PATH/.venv/bin/python"
npm ci --ignore-scripts
make check
make build
make package
make test-integration
```

`make check` checks formatting, runs Clippy on native and WASM code and runs Rust unit tests. Edit templates under `dev/templates` and logic in `dev/app.js`. The build precompiles Vue templates for CSP and creates the WASI component. The package target validates the ZIP using registry tooling and writes checksums in `dist`.

The integration target installs the ZIP through a local manifest fixture on a temporary SQLite and FakeWallet instance. It checks permissions, reactivation, owner isolation, unavailable dates, concurrent reservations and payment processing. Playwright edits schedules, books and pays on desktop and mobile, and checks for browser and CSP errors. To compare screens, set `LNCALENDAR_SOURCE` to a clone of LNCalendar containing commit 58696e8912e3df18c2b7137915225cf5a893786c. Paired captures are written under `dist`.

## Release

Update the manifest, Cargo and npm versions, lockfiles, runtime files and release notes. Push to main and wait for CI. After review, push a new tag matching the version, for example `git tag v0.1.1 && git push origin v0.1.1`. The release job publishes the ZIP and SHA256SUMS from the successful verification job. Download the assets again and verify the checksum before proposing a compatible registry entry.

## Attribution

The original templates, artwork and UI logic are adapted from [LNCalendar](https://github.com/lnbits/lncalendar/tree/58696e8912e3df18c2b7137915225cf5a893786c) under the [MIT license](LICENSE). See [third-party license](THIRD_PARTY_LICENSE) for the bridge adaptation.
