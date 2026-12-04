# V2.5 audit status

Reviewed the supplied manifest, diagnostic monitor and background source, upstream background source, build notice, README and LICENSE.txt. The supplied README identifies upstream uBO Lite 2026.1127.1828 and documents V2.3–2.5 changes. See [UPSTREAM.md](UPSTREAM.md) and [partial-source](partial-source/).

- Manifest V3; package version 2026.1127.1831; display version 2.5.0.
- Original copyright and GPL-3.0-or-later source notices are present in reviewed JS files.
- **Correction:** the supplied package's LICENSE.txt is the Inter font SIL OFL 1.1 notice, not the GPL text. Retain it and include a separate verbatim GPL license in the distribution. The repository's LICENSE contains GPL v3.
- The diagnostic background stores up to 300 samples in browser local storage if monitoring is enabled. It stores timing, status, mode, experimental flag and timestamp; it contains no external upload code. The monitor uses internal runtime messaging.
- Background code supports imported filter lists. A screenshot of the service-worker Network panel showed no requests during the displayed observation; this does not establish the absence of all transfers.
- The README explicitly warns against redistribution before complete corresponding source and GPL obligations are satisfied. Exact changed source files, generated rule inputs, and build scripts must still be established. This repository is not a complete corresponding source offer.
- No filtering engine files were changed.
