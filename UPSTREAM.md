# Upstream source references (V2.5 release preparation)

The upstream release identified in earlier development is [uBO Lite 2026.1127.1828](https://github.com/uBlockOrigin/uBOL-home/releases/tag/2026.1127.1828). GitHub confirms that this release resolves to commit `ecd9790e0e74f0084734f632e10b668569270b04`.

- uBOL-home: https://github.com/uBlockOrigin/uBOL-home/tree/ecd9790e0e74f0084734f632e10b668569270b04
- uBlock submodule: https://github.com/gorhill/uBlock/tree/e159d57496ebacd6cfa3a30e6e8d618ee2dcb6a9
- publish-extension submodule: https://github.com/gorhill/publish-extension/tree/e45c4c9b9deff033ceabf5b6717967ebca2dce67

To retrieve this upstream source and its pinned submodules:

```sh
git clone --branch 2026.1127.1828 --recurse-submodules https://github.com/uBlockOrigin/uBOL-home.git
```

The supplied manifest identifies AdShield PRO package version 2026.1127.1831 (display version 2.5.0). The three user-supplied source snapshots are in [partial-source](partial-source/). The exact relationship of the distributed package to the upstream release, all custom modifications, filter-list source snapshots and build inputs must still be established. These links and partial files are not a complete corresponding source offer. Do not publish the extension on that basis alone.
