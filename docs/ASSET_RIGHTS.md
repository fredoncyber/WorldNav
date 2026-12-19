# WorldNav asset provenance and rights register

**Recorded:** 2026-11-29  
**Scope:** Graphics present in the current public GitHub repository. This register is evidence tracking, **not** a grant of rights or a finding of copyright ownership.

## Maintainer statement and its limits

The maintainer previously reported that an **earlier globe-and-hand WorldNav logo was AI-generated**. On 2026-12-19, the maintainer supplied a **separate, preferred WorldNav compass/globe-and-airplane logo image** as the source for the website and PWA icons. This is a provenance statement only, not independent verification of authorship or usage rights. Creation history, any applicable generation or design-service terms, reference inputs, modifications and potential third-party source elements for both the earlier and newly supplied designs have **not** been documented or independently verified.

AI generation alone does not conclusively establish exclusive copyright ownership, trademark rights, unrestricted commercial usage rights or noninfringement. Those questions can depend on how the image was created, applicable service terms, human creative contributions and the law of the relevant jurisdiction.

Until provenance and usage rights are reviewed, **do not place WorldNav brand artwork under a new open-source software license or promise third-party rights to reuse it**.

## Asset inventory

| Repository paths | Use/relationship | Provenance evidence | Rights status |
|---|---|---|---|
| `icons/icon-192.png`, `icon-192.png` | Current branded small PWA and site icon; same Git blob | Resized PNG from maintainer-supplied original compass/globe-and-airplane logo image (2026-12-19); palette optimization for web delivery | Source provided; author, license and ownership not independently established |
| `icons/icon-512.png`, `icon-512.png` | Current branded large PWA icon; same Git blob | Resized PNG from the same user-supplied original compass/globe-and-airplane logo image; palette optimization for web delivery | Source provided; author, license and ownership not independently established |
| `eagle.png` | Historical image; not used by the current page or precache | Uploaded to repository; creation/source not supplied | **Unknown** — AI provenance of the globe logo does not establish the eagle's origin |

The previous globe-and-hand asset has been superseded in the working tree by the newly supplied logo. The current user-facing site and PWA manifest reference icons under `icons/`. The older `eagle.png` remains in the repository; removal from a future working tree would not automatically remove copies retained in Git history. File presence and commit authorship **do not prove** original creation or copyright title.

## Verification checklist (release blocker)

- [ ] Record the original creator/tool and applicable rights/terms for the currently deployed compass/globe-and-airplane logo and, where necessary, the historical globe-and-hand artwork.
- [ ] Determine whether either artwork used any third-party image references, protected marks or assets.
- [ ] Record whether there were substantive human-created modifications or a commissioned designer's involvement, and keep evidence without adding private prompts, credentials or personal data to the repository.
- [ ] Review permitted commercial use and redistribution of the generated output under the applicable service terms.
- [ ] Check the WorldNav name and visual identity for conflicts before branding or trademark claims; **no trademark registration is asserted here**.
- [ ] Identify the source, author and usage permission for `eagle.png`; if unneeded and provenance cannot be verified, decide whether to remove it from future distributions (history handling is a separate decision).
- [ ] Decide whether to keep the root duplicate icons and historical artwork in future release distributions; do not alter or delete them solely as part of this documentation PR.
- [ ] Have the maintainer approve a written asset-use and release decision. Seek qualified legal advice if rights remain materially uncertain.

## Separation from external services and data

WorldNav's source code and its logo are **not** covered automatically by the terms governing Open-Meteo, GeoNames, OpenStreetMap, OSRM or linked government websites. Provider attribution and permissions are tracked separately in [PROVIDERS.md](PROVIDERS.md).

**No new asset license, copyright ownership claim, trademark claim, or permission to reuse branding is created by this register.**
