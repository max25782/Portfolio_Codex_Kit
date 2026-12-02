# Asset registry, link policy and publication checklist

All current visual files and PDFs are private review material by default. They are intentionally NOT included in this kit. The previously generated Upwork archive may be used as a starting point, not automatically published. Check every crop at full resolution, including thumbnails, EXIF/metadata and hidden PDF text. Do not link to sandbox paths on the website. Do not share font files.

## Candidate assets
| Case | Required/desired media | Source / status |
|---|---|---|
| AluminCRM | dashboard, leads/offer, CAD plan, 3D, cutting optimization, manufacturing PDF, finance, mobile | owner screenshots; earlier 18-case archive `AluminCRM_Upwork_Portfolio_18_Cases.zip` contains draft covers/evidence; privacy review pending |
| AluminCRM | quote PDF | uploaded Hebrew quotation (3 actual pages): pricing/signature, specification, 3D link/conditions; original contains customer and business identifiers, never publish; regenerate with synthetic company/client and no real tokens/URLs |
| AluminCRM | timesheet | uploaded employee timesheet PDF; contains sensitive data, never publish; regenerate synthetic example |
| Finni | home, mission, mentor, parent flow | capture local synthetic screenshots from approved repo; no child data |
| Diana | home, work detail, admin | real public site and approved synthetic admin screenshot; private repo not publishable |
| ADU | catalog, panorama, finish selection | approved client media only; license/permission pending |
| VR | standard and stereo modes, diagnostic diagram | local capture using approved assets |
| Warehouse | high-level logical architecture | authored diagram based on approved CV, label conceptual; no internal employer screenshots |
| Audio Guide | home, nearby points, audio | owner-approved local captures |
| CV | updated professional resume PDF | supplied CV has older business volume and phone; obtain approval for revised public copy; do not automatically copy original |

## Links
Render only after verifying destination and permission. Case links generated locally. Website candidates: https://alumincrm.com, https://www.dianamyuri.com/. GitHub candidates: https://github.com/max25782/finni-site-3, https://github.com/max25782/my-360-viewer, https://github.com/max25782/vr-house, https://github.com/max25782/AudioGuideApp (visibility unverified). AluminCRM source is public but publication held pending security/privacy review: https://github.com/max25782/pashkovsky-pergolas. Diana private repo internal only. No invented links for Finni/ADU/VR/Warehouse/Audio Guide. Verify actual links manually or via safe GET of public landing pages only; do not probe admin routes. LinkedIn and GitHub profile in COPY.

## Private launch blocker — repository hygiene
Observed in public AluminCRM tree: tracked `.env.production`, build caches, CDK outputs and generated quote HTML. Contents of environment file were NOT read; no assertion of leaked secret. Owner should audit full Git history, revoke/rotate any exposed credentials, remove private/customer documents and generated outputs, review asset rights and repo visibility. `.gitignore` alone does not remove tracked files or history. No modifications to upstream repo authorized by portfolio task. Avoid linking source until resolved. For Diana, review admin/API authentication and upload confidentiality separately.

## Evidence policy
Use source labels for case-specific screenshots, architecture diagrams labelled conceptual, and honest status for unverified deployments. No client names, phone numbers, addresses, IDs, signatures, banking details, employee compensation, private emails, live signed links, access tokens or raw production exports. Use a new synthetic PDF rather than drawing opaque rectangles over original text. Keep all raw materials outside `public/` and outside portfolio Git. Any unresolved permission/metric = omit from public copy. Asset manifest can hold approved paths only, with alt/caption and permission status.
