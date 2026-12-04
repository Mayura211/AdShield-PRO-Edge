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

## Nested source dependencies (verified from local clone output)

- CodeMirror uBOL: https://github.com/gorhill/codemirror-ubol/tree/a9762d064abb81c24a83de7f36507b7c0f2cbb70
- s14e serializer: https://github.com/gorhill/s14e-serializer/tree/1f028eb315c14bb11f23f0ef6c4bf6c339d3b0b1
- publish-extension (nested): https://github.com/gorhill/publish-extension/tree/e45c4c9b9deff033ceabf5b6717967ebca2dce67

The developer successfully cloned the release and recursive submodules locally using a shallow clone. The original release workflow is [run 46049750434](https://github.com/uBlockOrigin/uBOL-home/actions/runs/46049750434). Its job completed successfully, but the API returned no retained workflow artifacts. The pinned generator attempts to read cached filter-list inputs and fetches them if absent. Its log messages alone do not establish whether an input was a cache hit, or identify its exact revision. Historical filter-list input contents remain unverified.

## Historical candidate recovery

The [candidate inventory](FILTER_SOURCE_CANDIDATES.json) identifies 63 distinct configured URLs. The latest uAssets gh-pages commit before the first rule generation start was [35504e215dbf003ba9662157d6538996164f612c](https://github.com/uBlockOrigin/uAssets/tree/35504e215dbf003ba9662157d6538996164f612c) (2026-11-27 16:50:47 UTC); all 21 directly referenced uAssets file paths exist in its tree. The master source candidate is [c3250fa816058ee239f4b9cbff5e21d7812a39c6](https://github.com/uBlockOrigin/uAssets/tree/c3250fa816058ee239f4b9cbff5e21d7812a39c6) (16:50:33 UTC). These are historical candidates, not proof of CDN content at build time or exact corresponding source. Other URLs, transitive includes and applicable licenses remain to be resolved. No extension files changed.
