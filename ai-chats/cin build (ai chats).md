# Indian CIN and LLPIN lookup tool

> **Summary:** **Conversation overview**

---

## 👤 Human

I have a task. The full brief is below (unedited):

Every Indian company has a 21-character Corporate Identity Number (CIN), for example L17110MH1973PLC019786. Every LLP has an LLPIN, for example AAA-1234. Build a web page where someone pastes a list of CINs and LLPINs, one per line, and gets back what each one means:

* Valid or not (and if not, exactly what is wrong)
* Company or LLP
* Listed or unlisted
* State
* Year of incorporation
* Company type (public, private, one-person company, government company, …)

Research the CIN format yourself. Then put the page online on any free host (GitHub Pages, Vercel, Netlify, …).
How we assess the project. AI steering 35 points, system architecture 20, functionality 20, presentation 15 and design 10. We use automated checks and AI to assess submissions and rank qualified projects for interview slots. Design it as if it were going live on filesure.in tomorrow, for CAs, lawyers and business owners. We will judge:

* How clear and pleasant it is to use, the first time, with no instructions
* Layout, typography, spacing and colour
* How it looks and works on a phone as well as on a laptop
* What it shows when the input is empty, wrong, or very long


Don't write code yet. First:
1. Summarise what is being judged and the points for each.
2. Research the CIN and LLPIN formats using web search. Prefer MCA or government sources.
3. Give a table of every CIN segment: position, allowed values, what it tells us.
4. List state codes and company type codes with sources. Mark anything where sources disagree or you are unsure.
5. Say what CANNOT be known from a CIN or LLPIN, so the page never claims it.

---

## 🤖 Claude

<details>
<summary>💭 Thinking</summary>



</details>

I'll research the CIN and LLPIN formats from official sources first, then lay out your five points without writing any code.

<details>
<summary>💭 Thinking</summary>



</details>

<details>
<summary>💭 Thinking</summary>



</details>

<details>
<summary>💭 Thinking</summary>



</details>

<details>
<summary>💭 Thinking</summary>



</details>

<details>
<summary>💭 Thinking</summary>



</details>

<details>
<summary>💭 Thinking</summary>



</details>

<details>
<summary>💭 Thinking</summary>



</details>

<details>
<summary>💭 Thinking</summary>



</details>

<details>
<summary>💭 Thinking</summary>



</details>

<details>
<summary>💭 Thinking</summary>



</details>

<details>
<summary>💭 Thinking</summary>



</details>

<details>
<summary>💭 Thinking</summary>



</details>

## 1. What is being judged

| Criterion | Points |
|---|---|
| AI steering | 35 |
| System architecture | 20 |
| Functionality | 20 |
| Presentation | 15 |
| Design | 10 |
| **Total** | **100** |

The brief also says assessors will judge first-time clarity with no instructions, visual design, phone and laptop behaviour, and empty, wrong or very long input. It should be built as if going live on filesure.in for CAs, lawyers and business owners.

AI steering is the largest share, so keep a record of what you asked, what you checked and what you overruled.

## 2. The formats

**CIN:** 21 characters in six parts. The best government source I found is a [MoSPI survey instruction manual (2016-17)](https://www.mospi.gov.in/sites/default/files/publication_reports/instruction_for_filling_part-I-II_ASI_Schd16-17.pdf). It's from the statistics ministry, not MCA. I found no official MCA specification.

**LLPIN:** three letters, a hyphen and four digits. An [MCA list of LLPs from 2012](https://www.mca.gov.in/Ministry/pdf/List%20of%20LLPs-2012.pdf) shows real examples such as AAA-7497, under a column that also covers FLLPINs (foreign LLPs).

## 3. CIN segments

| Position | Segment | Allowed values | What it tells you |
|---|---|---|---|
| 1 | Listing status | `L` or `U` | Listed or unlisted |
| 2–6 | Industry code | 5 digits | NIC activity code recorded in the CIN |
| 7–8 | State code | 2 letters, list below | State, or in some cases the Registrar (RoC) office |
| 9–12 | Year | 4 digits, not in the future | Year of incorporation |
| 13–15 | Ownership code | 3 letters, list below | Company type |
| 16–21 | Registration number | 6 digits | Number allotted by the RoC |

Your example `L17110MH1973PLC019786` reads as listed, industry 17110, Maharashtra, 1973, public company, number 019786.

## 4. Codes

### Company type

| Code | Meaning | Source |
|---|---|---|
| PTC | Private, Indian non-government | MoSPI |
| PLC | Public, Indian non-government | MoSPI |
| GOI | Union government company | MoSPI |
| SGC | State government company | MoSPI |
| FTC | Private foreign company incorporated in India | MoSPI |
| FLC | Public foreign company incorporated in India | MoSPI ⚠️ |
| ULT / ULL | Unlimited liability, private / public | MoSPI |
| GAT / GAP | Guarantee and association, private / public | MoSPI |
| NPL | Not-for-profit (old Section 25, now Section 8) | MoSPI, [Falcon Ebiz](https://www.falconebiz.com/blogs/cin-number-meaning-format-and-state-codes-explained.html) |
| OPC | One Person Company | Private sites only ⚠️ (not in the MoSPI list) |

⚠️ **FLC conflict:** several sites call it a Financial Lease Company. I'd follow MoSPI.

### State codes

I found no official list. These come mainly from Falcon Ebiz, a private company, so treat them as **secondary**.

| Codes | State or UT |
|---|---|
| AN, AP, AR, AS, BR | Andaman & Nicobar, Andhra Pradesh, Arunachal, Assam, Bihar |
| CH, CT, DN, DD, DL | Chandigarh, Chhattisgarh, Dadra & Nagar Haveli, Daman & Diu, Delhi |
| GA, GJ, HR, HP, JK, JH | Goa, Gujarat, Haryana, Himachal, Jammu & Kashmir, Jharkhand |
| KA, KL, LH, LD | Karnataka, Kerala, Ladakh, Lakshadweep |
| MP, MH, MN, ML, MZ, NL | Madhya Pradesh, Maharashtra, Manipur, Meghalaya, Mizoram, Nagaland |
| OR, OD | Odisha (older, newer) |
| PY, PB, RJ, SK | Puducherry, Punjab, Rajasthan, Sikkim |
| TN, TR, UP, WB | Tamil Nadu, Tripura, Uttar Pradesh, West Bengal |
| TG, TS | Telangana (older, newer) |
| UR, UT | Uttarakhand (older, newer) |
| PN, TZ | RoC Pune, RoC Coimbatore |
| DC, MR, ME, UW, WR | RoC Delhi-II, Mumbai-II, Nagpur, UP-II, Kolkata-II ⚠️ |

**Points to flag:**
- **New RoC codes:** Falcon Ebiz says new CINs can carry five new codes from 16 February 2026. The notification creating the offices [gave 1 January 2026](https://ibclaw.in/establishment-of-rocs-under-companies-act-2013-mca-notification-no-so-4850e-dated-23-10-2025/), and another site says [the date was later deferred](https://www.incorpx.io/private-limited-company-registration). I saw no government source for the deferral or the codes.
- **TG or TS:** accept both. TS appears on [companies incorporated in 2025](https://tracxn.com/d/legal-entities/india/horus-holdings-private-limited/__fPmoDFFcyH5EvE5u_7XM40mqXGNaAOLgqzrdx1gZlJk).
- **Industry code version:** MoSPI says NIC-2004, but some newer CINs appear to use NIC-2008. Show the number without naming the industry.

## 5. What the page must never claim

**From a CIN or LLPIN alone, it can't know:**
- Whether the entity exists. A well-formed number can be made up.
- Its name, status (active or struck off), address, directors, capital or filings.
- The exact incorporation date, only the year (CIN).
- Its current business activity.

**Traps specific to CINs:**
- MCA issues a new CIN when a company lists or delists, converts from private to public (or the reverse), or moves its registered office to another state. An old CIN can therefore be out of date.
- So the state is not necessarily where the company was first incorporated. A 1990 company that moved could carry a newer code, so don't reject "old year + new code".
- `U` doesn't prove that nothing is listed. Some companies with only certain debt or preference securities listed [are not legally "listed companies"](https://ca2013.com/wp-content/uploads/2021/02/Companies-SDD-Rules.pdf).

**For LLPINs:** the number gives you no state or year. The page should say "Not encoded in an LLPIN", and "Not applicable" for listed status and company type.

## What this means for the build

I suggest three results instead of two:
- **Invalid:** the structure is broken, with the exact position named.
- **Check this:** the structure is fine, but the state or type code isn't on our list.
- **Format valid:** always with a note that this is not a registry check.

My searches also turned up public GitHub checkers that appear to tackle this same task. I wouldn't copy them or treat them as authority.

If you're happy with these rules, the next step is a short architecture and screen plan, still without code.

---

## 👤 Human

Create a Claude Doc from your last answer.

---

## 🤖 Claude

<details>
<summary>💭 Thinking</summary>



</details>

I'll turn the research answer into a doc with the source links kept in.

---

## 👤 Human

Before coding, propose a plan:
- The simplest architecture that can go live tomorrow. Compare a static site with a framework and recommend one.
- Keep validation logic separate from the UI so it can be tested alone.
- Every error case, with the exact message a CA or business owner would see.
- Messy input: lowercase, spaces, commas, blank lines, duplicates, hidden characters, O typed for 0, 5,000 lines.
Ask me about any decision that is mine to make.

---

## 🤖 Claude

<details>
<summary>💭 Thinking</summary>



</details>

## Architecture: a plain static site

| | Static (HTML, CSS, JavaScript) | Framework (React, Next.js) |
|---|---|---|
| Setup | No build step | Build tooling and dependencies |
| Going live | Upload the files | Build, then deploy |
| 5,000 lines | Fine with paged results | Also fine with paged results |
| Growth | Gets untidy with many screens | Better for many screens |

**I recommend static.** It's one screen with no server or database. Everything runs in the browser, so pasted numbers are never sent anywhere, and the page can say so.

```
index.html, styles.css
src/codes.js       state and type codes, each with its source
src/normalise.js   cleans pasted text
src/validate.js    checks and decodes one identifier
src/messages.js    every user-facing result message
src/ui.js          the only file that touches the page
tests/             run with Node's built-in test runner
```

Only `ui.js` knows about the page. The logic takes text and returns a record (line number, original, cleaned, type, status, problems, decoded fields), so it can be tested alone or moved into filesure.in later. I'd host on GitHub Pages.

## Messy input

| Input | What happens |
|---|---|
| Lowercase | Capitalised, with a note |
| Spaces inside a number | Removed, with a note |
| Commas, semicolons, tabs | Treated as separators; complete numbers separated by spaces are split too |
| Spreadsheet rows with names | The number is picked out and the other text is noted as ignored |
| Blank lines | Skipped, but original line numbers are kept |
| Hidden characters, odd dashes | Removed or normalised, with a note |
| "CIN:", quotes, list numbering | Stripped |
| 5,000 lines | Summary counts, filters, 100 results per page; limit of 10,000 |
| One very long line | Shortened on screen |

## Error messages

Each result is **Invalid**, **Check this** or **Format valid**. Braces are filled in with real values.

| Case | Exact message |
|---|---|
| Nothing pasted | Paste at least one CIN or LLPIN, one per line. |
| Over the limit | You pasted {count} lines. We check up to 10,000 at a time. Please split the list. |
| Unreadable | We can't read this as a CIN or LLPIN. A CIN has 21 characters. An LLPIN looks like AAA-1234. |
| Too short | Too short: {n} characters. A CIN has 21, so {missing} missing. |
| Too long | Too long: {n} characters. A CIN has 21, so remove {extra}. |
| Two joined | This looks like two CINs joined together. Put each on its own line. |
| Symbol | Character {pos} is "{char}". A CIN uses only letters A–Z and digits 0–9. |
| Look-alike letter | Character {pos} looks like "{char}" but comes from another alphabet. Please retype it. |
| First character | The first character must be L (listed) or U (unlisted). Yours is "{char}". |
| Industry code | Characters 2–6 (industry code) must be 5 digits. Yours are "{value}". |
| State not letters | Characters 7–8 (state code) must be two letters. Yours are "{value}". |
| Unknown state (Check) | "{value}" is not a state or registrar code on our list. Please check the MCA record. |
| Year not digits | Characters 9–12 (year) must be 4 digits. Yours are "{value}". |
| Future year | The year of incorporation reads {year}, which is in the future. |
| Year before 1850 | The year reads {year}, which is too early. Please check characters 9–12. |
| Type not letters | Characters 13–15 (company type) must be three letters. Yours are "{value}". |
| Unknown type (Check) | "{value}" is not a company type code on our list. Please check the MCA record. |
| Registration number | Characters 16–21 (registration number) must be 6 digits. Yours are "{value}". |
| All zeros (Check) | The registration number is 000000. Please check the MCA record. |
| Malformed LLPIN | An LLPIN is 3 letters, a hyphen and 4 digits, like AAA-1234. Please check this one. |
| O or I for a digit | Character {pos} is the letter {letter} where a digit belongs. Did you mean {suggestion}? |
| FCRN | This looks like a foreign company registration number (FCRN). This page doesn't decode those. |
| GSTIN or PAN | This looks like a {GSTIN/PAN}, not a CIN or LLPIN. |

With a wrong length, positions shift, so only the length is reported. Otherwise, all problems in a number are listed together. An LLPIN missing only its hyphen is accepted, with the note "We added the hyphen."

The research doc from earlier is [here](https://claude.ai/artifact/HmH1tRNL8agL3c2N1gdPPM).

Three decisions are yours; pick below, and say if you want a different host.

---

## 👤 Human

Q: How should duplicates appear?
A: One row with a count (my pick)

Q: Letter O typed for zero?
A: Invalid, suggest a fix (my pick)

Q: What can users take away from the results?
A: CSV download and copy (my pick)

---

## 🤖 Claude

<details>
<summary>💭 Thinking</summary>



</details>

Those are locked in. Here's how each will work:

- **Duplicates:** matched after cleaning, so `l17110 mh1973plc019786` and `L17110MH1973PLC019786` count as one. The row shows the count and the original line numbers.
- **O for zero:** the number stays Invalid and shows "Did you mean…?" with the corrected version. Nothing changes unless the user accepts it, for example with a **Use this** button, after which it's checked again.
- **CSV and copy:** both follow the current filter, so someone can export only the invalid ones. There's one row per unique number, with its count, line numbers, status, decoded fields and message. Pasted text that a spreadsheet could run as a formula will be neutralised.

The build order would be:

1. Code lists and validation logic, with tests covering every error message and messy-input case.
2. The page, including the empty, error and 5,000-line states.
3. Phone and laptop layout.
4. A README with sources and limits, then deployment to GitHub Pages.

For step 4, you'll need a GitHub account and will have to upload the files yourself. I'll give you the steps.

**Shall I start with step 1?** Reviewing the logic and tests before any UI exists also gives you a clear checkpoint to show for AI steering.

---

## 👤 Human

Build only the validation logic, with automated tests.
- Report every problem in an entry, with character positions, not just the first.
- Never guess. Unknown codes must be shown clearly.
- LLPINs must not show a state, year or listing status.
- "Valid" means the format is correct, not that the company exists.
Run the tests and show me the actual output.

---

## 🤖 Claude

<details>
<summary>💭 Thinking</summary>



</details>

I'll build the validation modules and their tests now, then run them.

<details>
<summary>💭 Thinking</summary>



</details>

The validation logic is built, and all 22 tests passed on Node v22.24.0. It's in `cin-decoder-logic.zip`, with no UI and no dependencies. Run it with `npm test`.

This is the output, with only the npm upgrade notice removed:

```
> test
> node --test --test-reporter=spec

✔ decodes the CIN from the brief (2.069567ms)
✔ LLPIN shows no state, year or listing status (0.909653ms)
✔ reports every problem, with positions (0.663564ms)
✔ each CIN segment and its positions (0.723225ms)
✔ length, joined, symbol and look-alike (0.698672ms)
✔ wrong length still reports the other problems (0.143623ms)
✔ year limits (0.323988ms)
✔ unknown codes are shown, never guessed (0.295993ms)
✔ inherited object names are not treated as codes (0.263448ms)
✔ registrar codes do not claim a state (0.284827ms)
✔ O for zero is invalid, with a suggestion that is not applied (0.278268ms)
✔ no suggestion when the fix would still be wrong (0.097714ms)
✔ malformed LLPINs report each position (0.326797ms)
✔ other identifiers (0.117665ms)
✔ messy formatting is cleaned and noted (0.224855ms)
✔ separators, spreadsheet rows and company names (1.006314ms)
✔ a broken number next to a good one is not dropped (0.11187ms)
✔ duplicates become one row with count and line numbers (0.150054ms)
✔ empty input and the line limit (116.838569ms)
✔ 5,000 different lines (82.485122ms)
✔ a very long line gives one length problem (5.268373ms)
✔ every message is covered (0.140335ms)
ℹ tests 22
ℹ suites 0
ℹ pass 22
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 318.621301
```

**Changes from the plan** (check these):
- **Wrong length:** I had planned to report only the length. Following your "every problem" rule, it now checks the rest too. A missing or extra character early on can shift later positions, so the page should say that.
- **Very long entries:** over 100 characters, only the length is reported.
- **Messages:** some now name the character positions, and there's a new one for a wrong character in an LLPIN.
- **Registrar codes** such as `UW` or `PN` show the RoC office and no state.

**What the tests don't prove**
- They check error types and positions, not the exact wording of every message.
- They show the code follows our rules, not that the rules match MCA's. The state codes and `OPC` still rest on private sources.
- The line-splitting for company names and spreadsheet rows is a judgement call. Try it with a real pasted list if you have one.

CSV export and copy will come with the page. If these rules look right, the next step is the UI.

---

## 👤 Human

I'm a beginner. Please build the complete website now, using the research and plan above.

- Plain HTML, CSS and JavaScript only. No frameworks, installs or build steps.
- Files: index.html, style.css, validator.js (checking logic), app.js (screen), tests.html (opens in a browser and shows pass or fail), README.md.
- Give me every file in full, ready to download.
- It must work on phone and laptop, and handle empty, wrong and very long input.
- Then tell me how to open it on my computer and test it.

---

## 🤖 Claude

<details>
<summary>💭 Thinking</summary>



</details>

I'll build the site on top of the tested logic, then check it before handing it over.

---

## 👤 Human

Please build the complete website now, using the research and plan above.

- Plain HTML, CSS and JavaScript only. No frameworks, installs or build steps.
- Files: index.html, style.css, validator.js (checking logic), app.js (screen), tests.html (opens in a browser and shows pass or fail), README.md.
- Give me every file in full, ready to download.
- It must work on phone and laptop, and handle empty, wrong and very long input.
- Then tell me how to open it on my computer and test it.

---

## 🤖 Claude

<details>
<summary>💭 Thinking</summary>



</details>

I'll turn the tested logic into the full site, then run its tests and a click-through check.

<details>
<summary>💭 Thinking</summary>



</details>

<details>
<summary>💭 Thinking</summary>



</details>

The complete site is ready: all six files, plus `cin-checker-site.zip` with everything together.

The 23 tests passed in a simulated run of `tests.html`. A simulated click-through also handled empty input, the example, **Use this**, 5,000 lines and a 100,000-character entry. I haven't viewed it in a real browser, so check the layout yourself.

**Open it**
1. Download `cin-checker-site.zip`.
2. Unzip it (on Windows, right-click and choose **Extract All**).
3. Double-click `index.html`. Nothing needs installing.
4. Double-click `tests.html`. It should say **All 23 tests passed**.

**Test it**

| Do this | You should see |
|---|---|
| Press **Check numbers** with the box empty | A message asking you to paste a number |
| Press **Try an example** | Four rows, with one duplicate counted twice |
| Press **Use this** on the letter-O entry | It merges with the correct number, leaving three rows |
| Paste `hello` | Invalid, unreadable |
| Paste 5,000 lines from a spreadsheet | Summary, filters and pages of 100 |
| Filter to **Invalid**, then **Download CSV** | Only the invalid rows |

**Check the phone layout:** in Chrome on your laptop, press F12, then Ctrl+Shift+M (Cmd+Shift+M on a Mac), and choose a narrow width such as 375. Test on a real phone after it's online.

**Put it online:** create a public GitHub repository and upload the unzipped files to its top level. Then open **Settings → Pages**, choose **Deploy from a branch**, pick `main` and `/ (root)`, and save. GitHub shows the link once it's published.

Before submitting, try a few real CINs you can compare with MCA records. That tests the rules themselves, which the automated tests can't do.

---

