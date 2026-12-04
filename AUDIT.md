# V2.5 release audit status

Static inspection of supplied V2.5 ZIP, SHA-256 `6beabf400a8a618439469def79916a92a9833cf8b7859b91f0fe40aab6884fbd`.

- Manifest version 3; package version 2026.1127.1831; display version 2.5.0.
- Original Raymond Hill copyright and GPL-3.0-or-later source notices are present; LICENSE.txt is included.
- The optional monitor saves up to 300 local timing samples with mode, experimental flag, playback status and timestamp. It has local clear and CSV export controls.
- External filter-list fetching is supported. The diagnostic code has no direct external upload.
- Privacy policy updated to reflect these findings. Runtime network testing and final store declarations still require review.
- The supplied archive includes editable extension files and generated rulesets. Its ADSHIELD_README.txt explicitly warns that complete corresponding source has not been established. Upstream build scripts and the exact filter-list inputs/versions and modifications are still required before representing this as complete corresponding source.
- No filtering engine files were changed during this audit.
