# V2.5 source and privacy audit

## Verified against the supplied archives
- AdShield PRO V2.5 Edge ZIP contains 941 files; SHA-256: `6beabf400a8a618439469def79916a92a9833cf8b7859b91f0fe40aab6884fbd`.
- Manifest V3; package version 2026.1127.1831; display version 2.5.0.
- **License correction after direct archive inspection:** the root LICENSE.txt contains GPL v3. The separate Inter font license is at css/fonts/Inter/LICENSE.txt. The previously supplied standalone Inter font license saved under partial-source/LICENSE.txt is not the root license of the original ZIP.
- Original copyright and GPL-3.0-or-later notices are present in reviewed JavaScript.
- Optional diagnostics store up to 300 local timing samples, containing duration, playback status, filtering mode, experimental flag and timestamp. The reviewed diagnostic scripts contain no external upload code. The UI supports clearing and local CSV export.
- Imported filter-list fetching is supported. A service-worker Network screenshot showed zero requests in the displayed observation; runtime privacy across all extension contexts is not fully established.
- The V2 Engine Builder contains build.py, BUILD_EDGE.bat, BUILD_CHROME.bat and README.txt. It downloads and hash-verifies an official prebuilt release and changes manifest identity. It does not compile the V2.5 engine and filter inputs from corresponding source.
- The supplied V2.5 README explicitly warns against redistribution until complete corresponding source and applicable GPL obligations are satisfied.

## Remaining work
Obtain the exact upstream release archive, establish the actual changes and preferred editable source, preserve the pinned upstream build source and exact filter inputs, and verify the complete corresponding-source distribution and applicable third-party notices. See [UPSTREAM.md](UPSTREAM.md). This repository is not yet a complete corresponding-source offer.

A local source-preparation archive was created with the original 941 files, original V2 builder, file SHA-256 manifest, repackaging and upstream-comparison utilities. Its contents were verified against the supplied archive; it has not been uploaded to this repository. The upstream binary download failed in the audit environment. No filtering engine file was changed.


## Exact upstream comparison — 2026-12-04
The supplied official Edge release ZIP matches the SHA-256 pinned in the historical V2 builder: `cd4330bfd4253a40bc7519384e00da16815e1a24c0323fd18b6d1feaa7adc26b`.
Upstream regular files: 932. V2.5 regular files: 941. Identical files: 916; modified: 16; added: 9; removed: 0.

Modified paths:
- dashboard.html
- img/icon_128.png
- img/icon_128_off.png
- img/icon_16.png
- img/icon_16_off.png
- img/icon_32.png
- img/icon_32_off.png
- img/icon_512.png
- img/icon_64.png
- img/icon_64_off.png
- js/background.js
- manifest.json
- popup.html
- rulesets/ruleset-details.json
- rulesets/scripting/scriptlet/isolated/ublock-experimental.js
- rulesets/scripting/scriptlet/isolated/ublock-filters.js

Added paths:
- ADSHIELD_BUILD_NOTICE.txt
- ADSHIELD_README.txt
- adshield/appearance.js
- adshield/background.js
- adshield/dashboard.css
- adshield/monitor.js
- adshield/panel.css
- adshield/panel.js
- img/adshield.svg

A local source-changes archive contains the 25 exact replacement/addition files, text diff, old builder, GPL license, SHA-256 inventories and rebuild.py. Repacking the verified upstream release with that overlay reproduced all 941 V2.5 file hashes in a successful test. This archive has not been uploaded to GitHub. Repacking is not a compilation from complete corresponding source.

The pinned uBlock source commit has tools/make-mv3.sh and platform/mv3/make-rulesets.js; platform/mv3/rulesets.json references externally fetched filter lists. Historical input snapshots, necessary editable source for generated files, and full third-party license obligations remain to be established. Do not describe the current repository as complete corresponding source. No filtering engine changes were made.
