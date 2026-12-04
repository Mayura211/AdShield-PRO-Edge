# V2.5.1 follow-up verification — December 5, 2026

The source candidate ZIP is now present in the public repository (upload commit bc3f3f416e838d969b5c1b44b06cd1d451f8e989). See the README for the direct link. The developer reports that the tested websites showed no ads with the new package.

An independent offline build from the extracted candidate archive completed using Node 22.16.0, bash, jq and Python 3, with the captured input fetcher in offline mode. All 941 file paths matched the original test package: 869 files were byte-identical and the other 72 generated scriptlet files matched after normalizing the random UUID and consistently mapping the six random zeta function identifiers. [REBUILD_V2.5.1.sh](REBUILD_V2.5.1.sh) documents the offline procedure. No changes were made to the tested extension package.

Outstanding: review the full set of third-party license terms and notices, including the Polish filter snapshots under CC BY-NC-SA 4.0, the preferred editable forms of modified assets, and final runtime privacy disclosures. Do not claim universal ad blocking or certified GPL compliance. The Microsoft store submission remains a developer decision.

---
# V2.5.1 source rebuild — December 5, 2026

The [test-only workflow run](https://github.com/Mayura211/AdShield-PRO-Edge/actions/runs/47407633624) completed successfully. The downloaded artifact was statically inspected:

- Package version: 2026.1205.1; display version: 2.5.1 (source rebuild candidate).
- 941/941 packaged files match the recorded SHA-256 values. The hash manifest also lists the intentionally excluded compiler log.txt.
- All 121 captured filter input snapshots match their recorded SHA-256 hashes.
- All 56 declared ruleset files parse as JSON, and all directly referenced manifest resources exist.
- uBlock source, CodeMirror and serializer submodule source, filter snapshots, build scripts and GPL license are included in the source candidate.
- Test extension ZIP SHA-256: c17022010c3dd25d91fc124f39e5da4ae50950c1d20e553c1697fbc2d1205469
- Source candidate ZIP SHA-256: 80250804635800e5353f54eac163ce8d2955ca4f8f376ea05092ddeca3481904

The new package is not the November V2.5 build. Browser runtime testing, complete third-party license review, and permanent public source publication are still required. The Actions artifact is temporary, and is not a durable source offer. The source archive's build.sh expects a fresh kit directory and fetches source revisions; rebuilding directly from the populated archive and frozen snapshots has not been independently verified. Do not treat the test candidate as a certified store release.

---

# V2.5 source audit — status on December 5, 2026

**Not a complete corresponding-source offer.** Do not describe these materials as satisfying GPLv3 until the missing inputs and applicable license obligations have been resolved.

## Verified package provenance

- Base archive: uBOLite_2026.1127.1828.edge.zip
- Base SHA-256: cd4330bfd4253a40bc7519384e00da16815e1a24c0323fd18b6d1feaa7adc26b
- Local V2.5 package SHA-256: 6beabf400a8a618439469def79916a92a9833cf8b7859b91f0fe40aab6884fbd
- 932 base files; 941 V2.5 files; 916 unchanged, 16 modified, 9 added.
- Repackaging verification: 941/941 file contents reproduced using the original prebuilt base and exact replacement files. It does not establish compilation from original sources.

## Source candidates

- uBOL-home: https://github.com/uBlockOrigin/uBOL-home/tree/ecd9790e0e74f0084734f632e10b668569270b04
- uBlock: https://github.com/gorhill/uBlock/tree/e159d57496ebacd6cfa3a30e6e8d618ee2dcb6a9
- uAssets published: https://github.com/uBlockOrigin/uAssets/tree/35504e215dbf003ba9662157d6538996164f612c
- uAssets source: https://github.com/uBlockOrigin/uAssets/tree/c3250fa816058ee239f4b9cbff5e21d7812a39c6
- See [FILTER_SOURCE_CANDIDATES.json](FILTER_SOURCE_CANDIDATES.json) for historical candidate mapping.
- Local audit collected candidates for 63 distinct filter URLs. 21 historical snapshots match recorded Git blob hashes; 22 lack expected blob hashes. An additional 20 current snapshots are not verified historical inputs. Several explicitly postdate the November 27 base build.

## Open requirements

1. Recover the actual historical filter inputs and any included resources, or prepare a replacement build from documented frozen inputs; do not substitute current snapshots and call them original.
2. Verify build dependency revisions (including codemirror-ubol and s14e-serializer), source for generated scriptlets, and the license and attribution notices for all distributed components.
3. Publish the complete corresponding source for the actual distributed package. The local modification and audit ZIPs have not been uploaded to this repository.
4. Test the exact package in Edge, including runtime network behavior, and verify the final store declarations.
5. Submit through the developer's Partner Center account only when ready.

References: https://www.gnu.org/licenses/gpl-3.0.en.html and https://learn.microsoft.com/en-us/microsoft-edge/extensions/publish/publish-extension

The extension package and filtering engine were not modified by this documentation update.
