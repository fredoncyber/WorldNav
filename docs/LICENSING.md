# WorldNav software licensing — decision record

**Decision recorded:** 2026-11-29  
**Status:** Undecided; no express repository-wide software license granted by the maintainer.  
**Release status:** Evaluation candidate; not approved as a production release.

## Current decision

The maintainer has **not selected** MIT, Apache-2.0, another open-source license, or a proprietary distribution agreement. Accordingly, no `LICENSE` file is being added in this change, and the repository must **not** be described as MIT-licensed, Apache-licensed, or generally open source.

Public GitHub visibility is not a blanket permission to copy, redistribute, sublicense, or commercially exploit the source code. GitHub's platform terms may separately permit activities such as viewing and forking within GitHub. Contributors and prospective redistributors should not assume permission beyond applicable law, platform terms, or direct written permission from relevant rightsholders.

The repository also incorporates dependencies, APIs and external data with **separate** terms; see [provider register](PROVIDERS.md). A future WorldNav software license cannot override those third-party rights.

## Future licensing decision gate

Before selecting and publishing a code license:

1. Decide whether WorldNav is intended as an open-source portfolio project, a commercial product, or both.
2. Confirm who holds the rights necessary to license the contributed code, including any externally sourced snippets or collaborator contributions.
3. Choose license scope explicitly: application source code versus branding, icons, photographs and bundled data.
4. If an open-source license is selected, add its full unmodified license text and a precise scope statement; do not unintentionally include artwork whose rights are unverified.
5. Review provider terms, third-party notices and contribution arrangements separately.
6. Record the maintainer's decision and review date, then update `README.md`, `CHANGELOG.md` and the release gate.

**No license is granted by this document.** It records a pending choice rather than a legal determination about any particular asset.
