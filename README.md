# CIN and LLPIN checker

Paste CINs and LLPINs, one per line, and see what each one encodes. Plain HTML, CSS and JavaScript. Everything runs in the browser.

## Run
Open `index.html`. Open `tests.html` to run the tests.

## Files
`index.html` page, `style.css` design, `validator.js` checking logic, `app.js` screen, `tests.html` tests.

## Results
- **Format valid:** correctly formed. It does not confirm the entity exists.
- **Check this:** well formed, but with an unknown state or type code, or registration number 000000.
- **Invalid:** one main message first. A CIN of 21 characters lists each problem by position; any other length reports the length only, because positions cannot be trusted. Only characters known to be wrong are highlighted.

## CIN layout
1 listing (L/U), 2-6 industry, 7-8 state or registrar, 9-12 year, 13-15 company type, 16-21 registration number. An LLPIN is AAA-1234 and encodes no state or year.

## Sources and limits
- Structure and company types: [MoSPI ASI instructions 2016-17](https://www.mospi.gov.in/sites/default/files/publication_reports/instruction_for_filling_part-I-II_ASI_Schd16-17.pdf), a government source but not an MCA specification.
- State and registrar codes: mainly [Falcon Ebiz](https://www.falconebiz.com/blogs/cin-number-meaning-format-and-state-codes-explained.html), a private source. The newer RoC codes are not confirmed by government.
- OPC: private sources only.
- No registry lookup: no names, status or directors.

## Deploy on GitHub Pages
Create a public repository, upload these files to its root, then go to Settings, Pages, "Deploy from a branch", choose `main` and `/ (root)`, and save.
