# İstanbul–Antalya visual QA

final result: passed

## Findings

No outstanding P0, P1 or P2 layout or visual issues in the verified route views. The requested cookie banner omission is intentional. This is a front-end replica with an offline data snapshot.

## Comparison evidence

The reference is https://www.ucuzabilet.com/istanbul-antalya-ucak-bileti on 21 December 2026. The comparison is the Turkish, signed-out page, one adult in economy, one-way journey, the default campaigns filter and dismissed consent. Chromium 159 ran both views at 1 CSS pixel per image pixel with no density correction.

| View | CSS viewport and pixel size | Source | Local | Side by side |
| --- | --- | --- | --- | --- |
| Desktop | 1440 × 900, 1440 × 6235 scrolling | [Reference](qa/Dscroll.png) | [Implementation](qa/localDscroll.png) | [Comparison](qa/compareDscroll.png) |
| Phone | 390 × 844, 390 × 8229 scrolling | [Reference](qa/Mscroll.png) | [Implementation](qa/localMscroll.png) | [Comparison](qa/compareMscroll.png) |

The full views combine overlapping scroll captures to include content rendered only on entry to the viewport. The fixed back-to-top control can appear at multiple seams in those composites. Side-by-side previews use equal scaling. Original-size files were used for pixel comparisons.

The [desktop header](qa/compareD0.png), [mobile header](qa/compareM0.png), [calendar](qa/comparedefaultdate.png) and [passenger panel](qa/comparedefaultpax.png) were checked separately. [Desktop](qa/standaloneD.png) and [phone](qa/standaloneM.png) were also captured from the self-contained file with network access disabled. The calendar comparison includes an updated passenger count in the local view.

## Comparison history

1. P2. The first pass showed missing chart gaps, incorrect currency label positioning, visible empty-result rows, missing back-to-top control and a misplaced mobile campaign link. Restored inline spacing, label markup, table visibility, scroll state and phone-specific layout.
2. P2. A price table was repeated, mobile dates wrapped and the first calendar heading was a line too tall. Bound each table to its own route rows, restored abbreviated mobile dates and removed a stray numeric child from the React calendar. The revised table and calendar captures confirm alignment.
3. P3. A small height difference below the app promotion came from the send button. Restored its button styling. The final scroll comparisons have matching dimensions. At both viewport tops zero pixels exceeded an RGB absolute difference sum of 12. The desktop scroll composite also had no pixels above this threshold. The phone composite had a small difference at the floating button during scroll. This tolerance is a visual check and does not establish byte-identical rendering.

## Fidelity checklist

- Inter Latin and extended Latin font files are local. Header, date digits, tables, titles and small copy were compared for weight, wrap, spacing and line height.
- Navigation, form columns, border radii, campaign gaps, chart positions, FAQ rhythm, article, app area and footer were checked on both widths.
- Header blue, pale blue backgrounds, dark CTA, active tabs and chart colors were checked against the source. Image sizes, crop, logo transparency and sharpness were checked. All 101 desktop and 100 phone image elements decoded in the initial view including lazy content. Campaign images across all filters also decoded.
- The Turkish copy, captured fares, airline names and article are present. No other website pages were copied.
- Tested the swap, airport suggestions, one-way and return dates, counter and cabin changes, direct flight toggle, all travel tabs, currency conversion, six campaign filters, carousel next, chart hover and month navigation, FAQ expansion, back-to-top and mobile menu. No console or runtime errors in the interaction run. The standalone file loaded offline with no external asset calls. The search destination was intercepted for verification before it could reach the live service.

## Scope and follow-up

The airport list is a subset. Currency uses saved rates. Language preference does not translate the captured copy. Live results, authentication, messages and booking were excluded. Secondary product submissions open the live product pages. Third-party sign-in rendering is simplified, and the two unused date-picker icon variants unavailable from the source use the available local sprite. Calendar highlights, transient animation timing and font rasterization may differ by browser. Safari was not tested.

REA completed the source and local navigation scenarios and closed its temporary browsers. Passive page inspection was scoped to the selected page and excluded third-party frame contents. The source scenario ID was ev_9b3d94c83fcc34fc25d9de90c6adf77eabbf88edaee9bfaa82659853d6fcc103. The local scenario ID was ev_5774342f8f269e93b0cc7f4f4a920f2cc743d538526a807c24e6473d33e6c7e5. These session references were cleared after review. The saved visual comparisons above are the persistent evidence.
