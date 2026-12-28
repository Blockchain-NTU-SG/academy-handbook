# Cohort release and verification

The Education Team records the compatible Handbook and Builder Starter commit IDs in the cohort release pull request before learner links are updated. Review those exact revisions together. After approval, maintainers can create paired, immutable release references and update the Handbook's starter link. Record each lab's source commit alongside the starter baseline. Keep old lab branches and compatibility URLs available for learners following earlier links.

Use a small patch release for wording, link or setup fixes. Record any learner-visible effect on the released cohort. Route proposed changes to required evidence or assessment through Education approval, then publish them with a new curriculum version. Keep learners who started under earlier published criteria able to finish under those criteria.

## Content verification

Keep the existing editorial status and owner. Record factual, service and practical verification separately in the release PR or the page's change record, with evidence, date, method, owner and applicable version or service. A green documentation build is evidence of site validation. Verified dates belong only on the material actually checked.

| Check | Who | When |
| --- | --- | --- |
| Stable explanations, calculations, source attribution | Education Team | Before the first release, then when changing the explanation or primary source |
| Wallet and explorer UI, links, faucets, RPCs, APIs, dependencies | Track support or maintainer | Before each cohort and after a recurring blocker |
| Required practical path and recovery entry points | Track support | Before each cohort against the pinned starter and on relevant releases |
| Regulatory and safety references | Education Team | Before the cohort and whenever official guidance changes |

## Manual acceptance

Use a fresh browser profile and workspace. Record the date, OS, browser, lesson, time spent reading or working, time spent setting up, and any separate wait for external services. Ask at least one beginner to narrate what they expect to see before each action.

- From the homepage, navigate through programme and Week 0, identify cohort versus independent participation, and find the first Foundation walkthrough. Expand a self-check using the keyboard. Try search for active and retired material, visit an old route, and verify navigation in light and dark appearances on desktop and mobile.
- Try both track previews. For Builder, use a personal fork and trial both workspace routes. Run the doctor, change and commit one visible element, trigger an RPC failure and follow the recovery guidance in a separate checkout. Confirm no settings were overwritten.
- Before recommending Codespaces first, test a fresh hosted build, private forwarded Vite page, browser wallet injection, account and Sepolia chain changes, contract read and simulation, disposable Sepolia write, receipt and updated UI. Test on a learner-owned implementation. Confirm the published static build uses only public configuration and record how the local fallback worked.
- For Researcher, retrieve the live series or select the dated fallback under the lesson's conditions. Verify CSV, snapshot and provenance; run the SQL, cross-check a result and reproduce the chart. Record any external tool interruption separately.
- Review one valid but imperfect submission and one with a material evidence gap. Check that the learner can locate the relevant Handbook criterion and the reviewer can give a short next step in WCB.

Support owners should capture practical failures and choose which are launch blockers. Keep the local workflow available as long as the hosted workflow is an unverified preview.

### Beginner acceptance record

Record the revision pair, device, browser and operating system, expected
result, actual result, help needed and any confusing instruction. Time Core
reading, workspace setup, required task work and service waits separately.
Record a public Sepolia hash when relevant. Keep wallet addresses and other
personal identifiers out of shared screenshots where the record can be
verified without them.

| Journey | Evidence to record |
| --- | --- |
| Week 0 | The learner finds the programme, the first lesson, and the distinction between Handbook and WCB. |
| First Sepolia transaction | The learner checks the selected chain, finds the public receipt, and explains pending versus successful execution. |
| Remix | The learner changes and reads a value in Remix VM, then identifies a separate Sepolia deployment and receipt. |
| Track choice | The learner tries the browser Builder preview and the Researcher preview and describes the skills each uses. |
| Builder start and recovery | The learner opens a personal workspace, runs the doctor, edits a heading and sees it update. With RPC temporarily unavailable, they find what they can still practise and preserve the evidence they owe. |
| Researcher measurement | The learner keeps the three input artifacts, obtains 90 UTC dates in SQL, charts all the days and explains the independent spreadsheet check. |
| WCB review | The learner locates the relevant evidence checklist. A reviewer records a Complete and a Revise with a focused next step. |

### Hosted Builder acceptance

1. With a personal GitHub account, fork the compatible Starter revision and
   confirm who GitHub will bill before creating a codespace. Record build
   status and tool versions from `npm run doctor`.
2. Start Vite, open port 5173 as private and check that it opens in a separate
   browser tab. Edit a heading, see it redraw, then commit and push the
   change to the personal fork.
3. In an isolated learner-equivalent implementation, unlock the disposable
   wallet. Record whether it injects into the forwarded page, whether the
   page detects a changed account, and whether switching to Sepolia updates
   the displayed chain. Keep the port private.
4. Read the Registry and simulate a testnet write. On approval in the
   disposable wallet, record the resulting public Sepolia receipt and what
   the page displayed while waiting and after refreshing the value.
5. Stop Vite and stop the codespace. If any hosted step fails, record it and
   test the same implementation on localhost. The hosted route remains a
   preview until these steps pass.

### Handbook dependency review

A compatible lockfile refresh cleared all seven high-severity package entries
reported by npm. The refreshed lockfile keeps the existing direct framework
requirements and the Handbook checks passed. Package paths name the consumers
that bring the affected code into this project.

| Previous high entry and consumer | Compatible resolution and exposure |
| --- | --- |
| `minimatch → brace-expansion` | 5.0.9 to 5.1.4. Glob processing in build and development can stall on crafted input. Check generated pages and asset discovery. [Advisory](https://github.com/advisories/GHSA-qhr7-859c-m2p7) |
| `mermaid → dompurify` | 3.4.14 to 3.5.1. Potential browser exposure where Mermaid sanitises diagram output. Diagrams come from Handbook source. Check rendered labels and diagram interaction. [Advisory](https://github.com/advisories/GHSA-p98j-92pf-mc4p) |
| `vuepress-plugin-md-power → image-size` | 2.0.2 to 2.3.0. Image metadata parsing can stall the build or development server on crafted images. Check image sizing in generated pages. [Advisory](https://github.com/advisories/GHSA-5p2g-fcmc-qvqq) |
| `@vuepress/markdown` and `markmap-lib → markdown-it` | 14.3.1 to 14.3.3. Markdown parsing can stall on crafted source. Build and Markdown-derived content checks cover ordinary lessons. [Advisory](https://github.com/advisories/GHSA-vfgh-jcmw-g37q) |
| `@vue/compiler-core`, `postcss` and `sass → source-map-js` | 1.2.1 to 1.3.0. Source-map processing affects tooling. Check bundled output and build. [Advisory](https://github.com/advisories/GHSA-68fv-2mgg-jv7q) |
| `markmap-html-parser → cheerio → undici` | 6.28.1 and 7.29.1 to 6.29.2 and 7.30.5. Network client issues affect the Node-side consumers. The deployed site serves static assets without a Node HTTP client. Check content generation and the build. [Advisory](https://github.com/advisories/GHSA-2m5v-pch6-74hx) |
| `@vuepress/bundler-vite → vite` | 8.2.2 to 8.4.3. The cited dev server and editor behaviour affects development, while published output is static. Check local preview, bundle size and GitHub Actions. [Advisory](https://github.com/advisories/GHSA-rq7h-c2jc-7f22) |

The remaining report contains 31 moderate and four low entries, including
propagated entries on parent packages. The direct advisory groups involve
selector parsing (`css-what`), build file matching (`glob` and `minimatch`),
and KaTeX rendering with pre-existing prototype pollution. Glob inputs and
content selectors are maintained with the code. KaTeX can also participate in
browser rendering, where lesson formulas are authored content. Defer forced
upgrades of the VuePress and Plume stack until their compatible dependency
updates can be tested against search, formulas and the lesson components.

[Selector advisory](https://github.com/advisories/GHSA-4x64-245j-54h4) ·
[Glob advisory](https://github.com/advisories/GHSA-qxr8-q827-836c) ·
[Minimatch advisory](https://github.com/advisories/GHSA-g3hv-75wg-m249) ·
[KaTeX advisory](https://github.com/advisories/GHSA-238p-pmpm-9mq7)
