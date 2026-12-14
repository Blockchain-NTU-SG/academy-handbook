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
