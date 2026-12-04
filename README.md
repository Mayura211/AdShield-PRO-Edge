# AdShield PRO — Edge

Independent desktop content blocker based on uBlock Origin Lite by Raymond Hill and contributors. Not an official uBlock Origin Lite release.

## V2.5.1 — source rebuild candidate

- Display version: 2.5.1; package version: 2026.1205.1.
- [Download the public source archive](https://github.com/Mayura211/AdShield-PRO-Edge/raw/main/AdShield_PRO_V2.5.1_SOURCE_CANDIDATE.zip).
- [Offline rebuild script](REBUILD_V2.5.1.sh): place this script in the extracted source archive root and run it on Linux with Node 22, Python 3, jq, zip and bash.
- Source archive SHA-256: 80250804635800e5353f54eac163ce8d2955ca4f8f376ea05092ddeca3481904.
- Tested extension ZIP SHA-256: c17022010c3dd25d91fc124f39e5da4ae50950c1d20e553c1697fbc2d1205469.
- GitHub Actions build succeeded. Independent offline rebuild reproduced 869/941 files byte-for-byte; the remaining 72 generated scriptlet files match after consistent normalization of compiler-generated random identifiers.
- The developer reports successful local ad-blocking tests. This is not comprehensive runtime or privacy testing.

The source archive and rebuild instructions are public. Third-party licensing and final store disclosure review remain outstanding; this is not a legal compliance certification. See [SOURCE_STATUS.md](SOURCE_STATUS.md).

## License and attribution

Based on uBlock Origin Lite. See [LICENSE](LICENSE), individual source notices and [CREDITS.md](CREDITS.md). Third-party filters and libraries have separate license terms. In particular the included Polish filter snapshots carry CC BY-NC-SA 4.0 notices; commercial use requires separate review.

## Privacy

[Privacy Policy](PRIVACY.md).

## Upstream

- https://github.com/uBlockOrigin/uBOL-home
- https://github.com/gorhill/uBlock
- https://github.com/uBlockOrigin/uAssets
