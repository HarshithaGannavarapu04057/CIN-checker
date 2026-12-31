# CIN checker project brief

> **Summary:** **Conversation overview**

---

## 👤 Human

FileSure (filesure.in) holds the official records of every Indian company and LLP: master data, directors, financials, filings and the original MCA documents. A small team builds it with the best AI tools available.

Use AI. We expect it. Claude, ChatGPT, Cursor, Copilot, anything you like. We are not testing whether you can work without AI. We are testing how well you work with it: how you prompt it, how you check it, and what you make with it.

There is one task. It takes about 3 hours. Send everything from the [Send your work](https://careers.filesure.in/project/send) tab by Thursday, 31 December at 11:59 pm India time.

The task: build a CIN checker
Every Indian company has a 21-character Corporate Identity Number (CIN), for example L17110MH1973PLC019786. Every LLP has an LLPIN, for example AAA-1234. Build a web page where someone pastes a list of CINs and LLPINs, one per line, and gets back what each one means:

Valid or not (and if not, exactly what is wrong)
Company or LLP
Listed or unlisted
State
Year of incorporation
Company type (public, private, one-person company, government company, …)
Research the CIN format yourself. Then put the page online on any free host (GitHub Pages, Vercel, Netlify, …).

How we assess the project. AI steering 35 points, system architecture 20, functionality 20, presentation 15 and design 10. We use automated checks and AI to assess submissions and rank qualified projects for interview slots. Design it as if it were going live on filesure.in tomorrow, for CAs, lawyers and business owners. We will judge:

How clear and pleasant it is to use, the first time, with no instructions
Layout, typography, spacing and colour
How it looks and works on a phone as well as on a laptop
What it shows when the input is empty, wrong, or very long
What to send
Live link to the page. It must open for anyone, without signing in.
Code repository. A public GitHub link, with all your code pushed.
Your full AI chats. Every conversation you had with AI for this task, unedited. We read them to see how you prompt. For Claude.ai or ChatGPT, share links to the chats, and also save each chat as a Markdown file (.md) in a folder named ai-chats in your repository. Use a chat-export browser extension: it saves the whole chat as Markdown in one click. We need Markdown, not PDF or screenshots. Open the file and check it shows your own messages in full. Don’t ask the AI to write out the chat for you: that is a rewrite, not the chat. We can’t always open share links, and a chat we can’t read counts as not sent. For Claude Code, Cursor or another editor, export the chat history into that same folder.
A video where you show us your project, as you would in a live interview. About 5 minutes, 10 at most. How to make it is just below.
Without the AI chats and the video, the project is not reviewed.

The video: show us your project, as you would in a live interview
Imagine we are sitting across from you and we say, “Show us what you built.” Share your screen, turn your camera on, and talk us through it. About 5 minutes is enough, 10 at most.

We’d like to hear the story of your project:

What you built. Open the page and use it, the way a customer would.
How the parts connect. Trace one example from input to result. What could go wrong and how would you check it? You can use AI throughout. You don’t need to write or explain individual lines of code.
The decisions you made. What did you choose, and why? What did you decide against?
How you steered the AI. What did you ask for, and where did you have to change its direction?
What the AI got wrong. Show us a real example.
How you fixed it. How did you notice, and what did you do?
Talk to us, don’t read to us. In an interview you wouldn’t read your answers from a page, so please don’t do it here, and don’t ask AI to write a script. A few points on paper are fine. So are pauses, small mistakes and simple English. You built this, so nobody can explain it better than you.

If you read from a script, we can’t take your project forward, because we can’t tell what you understand.

The next round: live, with your AI tools
If we shortlist you, we meet for 30 minutes on a video call. You share your screen, and we ask you to change something in your own page, live, using whatever AI tools you like, while you talk us through it.

What we look at
Does it work? We’ll paste in tricky numbers.
Is it well designed? Would a first-time visitor understand it and enjoy it?
How do you prompt? Clear asks, good context, steering the AI when it goes wrong, not just accepting its first answer.
Do you understand what you built? Can you explain it simply?

So this is what i got from the company . I need to show prompt i have give . So I hope u did understood what am i supposed to do from the script i shared. Now give me prompts  to use claude from another account so that i get perfect output. and also i have to share what they have given to in that account too. 

Make it look professional

---

## 🤖 Claude

<details>
<summary>💭 Thinking</summary>



</details>

I'll check the CIN format first, so the prompts test for the right things.

<details>
<summary>💭 Thinking</summary>



</details>

Yes, I understand: you're building a CIN and LLPIN checker, and **your prompting is worth the most marks** (35 of 100).

**One important point first:** the company asks for *every* AI conversation about this task, so export **this chat too**, along with the other account's. Treat these prompts as a starting draft, change them to sound like you, and reply to what Claude actually gives you.

## Prompt 1: Brief and research
Paste the company's full text where shown.

```
I have a hiring task from FileSure. The full brief is below, unedited.

<brief>
[PASTE THE COMPANY'S FULL TEXT HERE]
</brief>

Don't write code yet. First:
1. Summarise what is being judged and the points for each.
2. Research the CIN and LLPIN formats using web search. Prefer MCA or government sources.
3. Give a table of every CIN segment: position, allowed values, what it tells us.
4. List state codes and company type codes with sources. Mark anything where sources disagree or you are unsure.
5. Say what CANNOT be known from a CIN or LLPIN, so the page never claims it.
```

## Prompt 2: Plan

```
Before coding, propose a plan:
- The simplest architecture that can go live tomorrow. Compare a static site with a framework and recommend one.
- Keep validation logic separate from the UI so it can be tested alone.
- Every error case, with the exact message a CA or business owner would see.
- Messy input: lowercase, spaces, commas, blank lines, duplicates, hidden characters, O typed for 0, 5,000 lines.
Ask me about any decision that is mine to make.
```

## Prompt 3: Logic and tests

```
Build only the validation logic, with automated tests.
- Report every problem in an entry, with character positions, not just the first.
- Never guess. Unknown codes must be shown clearly.
- LLPINs must not show a state, year or listing status.
- "Valid" means the format is correct, not that the company exists.
Run the tests and show me the actual output.
```

## Prompt 4: Interface

```
Now build the page on top of the tested logic.
Users: CAs, lawyers and business owners, first visit, no instructions.
- A paste box, a "try an example" button, and a summary of valid and invalid counts.
- Readable results: a table on laptop, cards on phone.
- Filter to invalid entries, copy results, download CSV.
- Clear empty, error and very long list states.
- Calm, professional style. No generic gradients or emoji.
- Accessible, and safe against HTML typed into the box.
Show me screenshots at 375px and 1440px wide.
```

## Prompt 5: Critical review

```
Act as a strict FileSure reviewer. Try to break the page with tricky inputs.
Check every state and type code against your sources again.
Score it on the brief's criteria, list the problems by severity, and fix the serious ones. Don't praise it.
```

## Prompt 6: Publish

```
Help me put this on GitHub Pages step by step. Write a README covering the rules, sources, decisions, limitations and how to run the tests.
```

## Check these yourself
- **LLPIN:** it should be read as a format only, because it carries no coded information.
- **Type codes:** sources word some differently. GAP appears as General Association Public and as a public company limited by guarantee.
- **Bad sources:** one page claims an LLPIN is exactly 10 characters, which conflicts with the company's own example, `AAA-1234`. If Claude makes a mistake like this, record it for your video.

## When something is wrong

```
This is wrong. I entered [input], expected [result] and got [result].
Explain the cause, add a test that fails, then fix it.
```

## Before you submit (31 December, 11:59 pm IST)
- Live link opens in a private window without signing in
- Public GitHub repository with all code
- **All** chats saved as `.md` in `ai-chats/`, including this one
- Video with your camera on, in your own words, with **no script**

Sources: [FalconEbiz](https://www.falconebiz.com/blogs/cin-number-meaning-format-and-state-codes-explained.html), [IndiaFilings](https://www.indiafilings.com/learn/cin-number-meaning), [IncorpX](https://www.incorpx.io/blog/llpin-llp-identification-number), [Paperli](https://paperli.ai/what-is-llpin)

---

## 👤 Human

guide me what am i supposed to do now

---

## 🤖 Claude

Start with setup, then run the prompts one at a time. The task takes about 3 hours and you have until Thursday night, so you can sleep first and start in the morning.

**1. Set up (15 minutes)**
- Create a GitHub account if you don't have one, then a public repository named something like `cin-checker`.
- Add a chat-export extension to your browser and test that it saves a `.md` file.

**2. Start the build**
- In the other account, open a **new chat**.
- Send **Prompt 1**, with the company's full text pasted inside it.

**3. Work through the rest**
- Read each answer before sending the next prompt.
- After Prompt 1, check two or three codes against the source links yourself.
- After Prompt 2, ask why it chose that design. You'll need to explain it in the video.
- After Prompts 3 and 4, try your own inputs and report anything wrong.
- Keep a short note of each mistake: what went wrong, how you noticed and how you fixed it.

**4. Publish (Prompts 5 and 6)**
- Put the page on GitHub Pages.
- Open the live link on your phone and in a private window.

**5. Submit**
- Save both chats, this one and the build chat, into the `ai-chats` folder and upload it to the repository.
- Record your video, about 5 minutes, camera on and no script.
- Send the live link, repository link, chats and video from the "Send your work" tab.

**Your next action:** create the GitHub repository, then send Prompt 1. When Claude replies, you can bring the answer here if you want help checking it.

---

## 👤 Human

the limit got over in that now tell me what should i do.

---

## 🤖 Claude

<details>
<summary>💭 Thinking</summary>



</details>

You have time, since the deadline is Thursday night. **The simplest option is to wait for the reset.** The limit message usually says when you can continue, and it's past midnight, so this is a good time to sleep.

If you don't want to wait, you can:

- **Use another AI tool** such as ChatGPT or Copilot. The company allows any of them.
- **Continue here.** I can build the checker with you, as long as this chat still has usage left.

Whichever you choose, **first save the chat that hit the limit** as a `.md` file, and copy any code or research it gave you.

If you move to a new chat or tool, send this first:

```
I'm continuing a hiring task from an earlier chat that hit its usage limit.

<brief>
[PASTE THE COMPANY'S FULL TEXT]
</brief>

<done_so_far>
[PASTE THE LAST ANSWER, PLAN AND ANY CODE]
</done_so_far>

Check the earlier work for mistakes before building on it.
Then tell me the next step and wait for my reply.
```

Include that new chat in `ai-chats/` too. Switching tools can also help your video: you can show how you handed over the context and checked the earlier work.

**How far did you get:** the research, the plan or the code?

---

## 👤 Human

the research

---

## 🤖 Claude

Good, that's the first stage done. **Next is the plan.**

1. Save the research chat as a `.md` file.
2. Copy the research answer.
3. When the limit resets, or in another tool, send this:

```
I'm continuing a hiring task from an earlier chat that hit its usage limit.

<brief>
[PASTE THE COMPANY'S FULL TEXT]
</brief>

<research>
[PASTE THE RESEARCH ANSWER]
</research>

First, check the research for mistakes or claims without good sources.
Then, before writing code, propose a plan:
- The simplest architecture that can go live tomorrow. Compare a static site with a framework and recommend one.
- Keep validation logic separate from the UI so it can be tested alone.
- Every error case, with the exact message a user would see.
- Messy input: lowercase, spaces, commas, blank lines, duplicates, hidden characters, O typed for 0, 5,000 lines.
Ask me about any decision that is mine to make.
```

If you'd like me to check the research first, **paste it here**. I'll point out anything doubtful before you build on it.

---

## 👤 Human

---

## 🤖 Claude

<details>
<summary>💭 Thinking</summary>



</details>

I'll check the doubtful points against other sources before you build on them.

<details>
<summary>💭 Thinking</summary>



</details>

The research is **solid enough to build on**. It separates official from unofficial sources and admits what it couldn't confirm. These points need attention:

| Point | What I'd do |
|---|---|
| **New office codes date** | A law firm reports the start was deferred to 16 February 2026 by notification S.O. 6112(E). That supports the date, but I haven't seen the government copy. |
| **New codes in CINs** | Still treat as unconfirmed. Accept them, with a note. |
| **Ladakh "LH"** | I couldn't confirm it. Ask for a real source or example. |
| **No earliest year** | A year like 0001 could pass. Add a sensible lower limit. |
| **GOI, SGC, NPL** | Don't claim public or private for these, since the code alone doesn't say. |
| **"Check this" result** | A good idea, but the brief asks valid or not. The wording must stay very clear. |

Uttarakhand is fine: one guide gives UT for newer companies and UR for older ones.

**The "Check this" result is your decision.** I'd keep it, because calling an unfamiliar code "invalid" could wrongly reject a real company. Be ready to say that in your video.

Now send this in your build chat:

```
I checked your research. Before planning:
1. Find a source or a real CIN for Ladakh's "LH". If there is none, mark it unconfirmed.
2. Add a rule for impossibly old years and justify the limit.
3. Don't infer public or private from GOI, SGC or NPL.
4. I want three results (Valid format, Check this, Invalid). Make it obvious to a first-time user what each means.

Then, without writing code, propose the architecture and screen plan:
- Compare a plain static site with a framework and recommend one.
- Keep validation logic separate from the UI so it can be tested alone.
- Give the exact message for every error case.
- Handle lowercase, spaces, commas, blank lines, duplicates, hidden characters, O typed for 0, and 5,000 lines.
Ask me about any decision that is mine to make.
```

Change point 4 if you disagree with it. Then **paste the plan here** if you want it checked.

---

## 👤 Human

i do need a clear answer for these

What am i supposed to do rn ?
an app or a website 

and where do i have to build if i have to can i get the code for everything. or the actual prompt where i can give in . and what i have to do step by step in that claude. i gAVE PROMPT TILL 3 AND DID NOTHING . IF IM BUILDING SOMETHING WHERE AM I SUPPOSED

---

## 🤖 Claude

<details>
<summary>💭 Thinking</summary>



</details>

**You're making a website, not an app.** It's one web page where someone pastes numbers and sees the results.

**Where to build it**
- **Claude** (your other account) writes the code.
- **GitHub** stores the code.
- **GitHub Pages** puts it online for free and gives you the link.

You don't need to install anything.

## Do this now

**Step 1.** Go to the chat where you sent prompts 1 to 3 and send this:

```
I'm a beginner. Please build the complete website now, using the research and plan above.

- Plain HTML, CSS and JavaScript only. No frameworks, installs or build steps.
- Files: index.html, style.css, validator.js (checking logic), app.js (screen), tests.html (opens in a browser and shows pass or fail), README.md.
- Give me every file in full, ready to download.
- It must work on phone and laptop, and handle empty, wrong and very long input.
- Then tell me how to open it on my computer and test it.
```

**Step 2.** Download all the files into one folder. Double-click `index.html` and it opens in your browser.

**Step 3.** Try `L17110MH1973PLC019786`, `AAA-1234`, some rubbish text and an empty box. Open `tests.html` too.

**Step 4.** If anything looks wrong, tell that chat what you typed, what you saw and what you expected.

**Step 5.** On github.com, create a **public** repository, choose **Add file → Upload files**, drag in all the files and click **Commit changes**.

**Step 6.** In the repository, open **Settings → Pages**. Choose **Deploy from a branch**, then **main** and **/ (root)**, and save. Your link appears there after a few minutes.

**Step 7.** Save your chats in an `ai-chats` folder, record the video and submit by **31 December, 11:59 pm**.

## If that chat hits its limit again
Tell me **"build it here"** and I'll create the files in this chat. You'd then follow steps 2 to 7, and include this chat in your submission as well.

**Start with step 1.** Come back when you have the files or if you get stuck.

---

## 👤 Human

after step 2 , i opened index.html and i gave an example it didnt worked till the example was given it was fine but if i clicked check numbers its not working .

---

## 🤖 Claude

<details>
<summary>💭 Thinking</summary>



</details>

The page opens but the check fails, so something is breaking when the button is clicked. Note this down, because it's a good **"what the AI got wrong"** example for your video.

**1. Check the file names.** All files should be in the same folder, named exactly:
`index.html`, `style.css`, `validator.js`, `app.js`

Downloads often become `validator (1).js` or end up in another folder. If you find that, fix it, refresh the page and try again.

**2. If it still fails, find the error.** With the page open in Chrome, press **F12** (or **Ctrl+Shift+J**), open **Console**, then click **Check numbers**. Copy any red text, or take a screenshot.

**3. Send this to the build chat:**

```
I opened index.html by double-clicking it. The "try an example" button fills the box, but clicking "Check numbers" does nothing.

Console error: [PASTE THE RED TEXT, OR "none"]
Files in my folder: [LIST THE FILE NAMES]

Find the cause and explain it simply before changing anything. Then give me the full corrected files, and add a test or check that would have caught this.
```

**4. Replace the old files** with the new ones, refresh with **Ctrl+F5** and try again.

If that chat has hit its limit, **attach `index.html`, `app.js` and `validator.js` here** with the red error text, and I'll fix it.

---

## 👤 Human

---

## 🤖 Claude

<details>
<summary>💭 Thinking</summary>



</details>

Good news: **your code may be fine.** The browser just **can't find the other three files**: `style.css`, `validator.js` and `app.js`. So this is a file location problem, and I wouldn't present it in your video as an AI code mistake, as I suggested earlier.

**Fix it like this:**

1. Make a new folder on your Desktop called `cin-checker`.
2. Download all the files from the build chat into it, including `index.html`.
3. In the folder, click **View → Show → File name extensions** (on Windows 10, tick it under **View**).
4. Check the names match exactly:

```
cin-checker
├── index.html
├── style.css
├── validator.js
├── app.js
├── tests.html
└── README.md
```

5. Double-click the `index.html` **inside this folder**.

**Watch for these:**
- **Names** like `app (1).js`, `app.js.txt` or `Validator.js`: rename them.
- **A ZIP file:** right-click it, choose **Extract All**, and open `index.html` from the extracted folder.
- **A missing file:** ask the build chat, "Give me the full `app.js` as a downloadable file."

You'll know it worked when the page **looks styled** and **Check numbers** shows results. If it doesn't, send me a screenshot of the folder.

---

## 👤 Human

This is the output and its the same output for invalid also. I expected the invalid to show the invalid character (not sure if it was crct format to show).

---

## 🤖 Claude

<details>
<summary>💭 Thinking</summary>



</details>

**It's working now.** "Invalid" is the right result, and the red wavy lines do mark the wrong characters. The `3`, `J` and last digits aren't marked because they're allowed in those positions.

**The problem is that it's confusing.** Your input starts like an LLPIN (`AAA-`) but is much longer, and the page treats it as a broken CIN with seven errors. A first-time user wouldn't know what to fix.

Send this to the build chat:

```
I entered AAA-Y39588137J0134. "Invalid" is correct, but seven error messages are confusing.

Change it so that:
1. There is one clear main message first.
2. If the entry starts like an LLPIN (three letters and a hyphen), explain that an LLPIN looks like AAA-1234 and this has extra or wrong characters.
3. If it is neither close to a CIN nor an LLPIN, say so and show one example of each.
4. Position-by-position errors appear only when the length is 21. For near lengths, such as 20 or 22, say how many characters are missing or extra.
5. Highlight only characters we can be sure are wrong.
Add tests for these cases and give me the full updated files.
```

Then try these:

| Type this | What you should see |
|---|---|
| `L17110MH1973PLC019786` | Format valid |
| `L17110MH1973PLC01978` | 1 character missing |
| `L17110MH19X3PLC019786` | Only the `X` marked |
| `AAA-1234` | Valid LLPIN |
| `AAA-12345` | LLPIN with an extra digit |

This is a **good example for your video**: the result was correct but unclear, and you noticed and redirected it. Take a screenshot before replacing the files.

If by "same output for invalid also" you meant that *different* inputs show this exact result, tell me what you typed.

---

## 👤 Human

u can use the prompt u have given if any mistake fix it and continue with the remaining work

---

## 🤖 Claude

<details>
<summary>💭 Thinking</summary>



</details>

I'll make the fix and carry on from here, but **I don't have your code yet**. It's in the other chat and in your folder.

**Attach these files from your `cin-checker` folder:**
- `index.html`
- `style.css`
- `validator.js`
- `app.js`
- `tests.html`
- `README.md`

If `.js` files won't upload, make copies, rename them to `app.js.txt` and `validator.js.txt`, and attach those.

**Once they're here, I will:**
1. Fix the confusing error messages.
2. Add tests and run them.
3. Check other tricky inputs and the phone and laptop layouts, as far as I can here.
4. Finish the README and send you the updated files.

You'll still need to **upload to GitHub, turn on Pages, save the chats and record the video**. I'll take you through each step.

Since I'll be working on the code, **export this chat into `ai-chats/`** along with the others.

---

## 👤 Human

---

## 🤖 Claude

<details>
<summary>💭 Thinking</summary>



</details>

I have all your files. I'll fix the error messages, run the tests and check the page at phone and laptop widths.

<details>
<summary>💭 Thinking</summary>



</details>

---

## 👤 Human

---

## 🤖 Claude

<details>
<summary>💭 Thinking</summary>



</details>

I'll check that last night's changes are still in place, review the screenshots and then send you the files.

<details>
<summary>💭 Thinking</summary>



</details>

The screenshots look right except the last card: pasted HTML is being treated as a long CIN. I'll fix that, retest and send the files.

<details>
<summary>💭 Thinking</summary>



</details>

I've fixed the confusing error messages and **put the updated website in `cin-checker.zip`**. All 27 tests pass. At phone and laptop widths nothing overflowed sideways. The web font couldn't load here, so check how the text looks on your computer.

**What changed**
- `AAA-Y39588137J0134` now gives one LLPIN message instead of seven errors.
- A CIN with the wrong length reports how many characters are missing or extra.
- Text close to neither format shows an example of each. I found pasted HTML being read as a long CIN and fixed that too.

**Your steps today** (the deadline is tomorrow, 11:59 pm)
1. Download the zip, choose **Extract All**, then open `index.html` and `tests.html`.
2. On github.com, create a **public** repository and upload the extracted files, not the zip.
3. Go to **Settings → Pages → Deploy from a branch → main, / (root) → Save**.
4. Open your live link on your phone and in a private window.
5. Export **every** chat as `.md`, including this one, and upload them in a folder named `ai-chats`.
6. Record your video, then submit the live link, repository link, chats and video.

**For your video**
- **The mistake:** seven errors for one bad entry. The result was correct but unhelpful.
- **How you noticed:** you typed a random entry and couldn't tell what to fix.
- **The fix:** one main message, and position errors only when the length is right.
- **A decision to explain:** unknown codes show "Check this" instead of "Invalid", so a real company isn't wrongly rejected.
- **A limitation:** state codes come from private sources, and "Format valid" doesn't prove the company exists.

Try a few inputs yourself before recording, so you can explain what you see. Once it's online, send me the repository link if you get stuck.

---

## 👤 Human

can u just check whats the mistake and in particular file ill change it. i dont want whole folder

---

## 🤖 Claude

<details>
<summary>💭 Thinking</summary>



</details>

**The mistake:** the old code ran every position check even when the length was wrong, so one bad entry produced seven errors.

The fix touches more than one file, but you don't need the whole folder. **Replace these three:**

| File | What changed |
|---|---|
| `validator.js` | The main fix: one clear message, and no position errors when the length is wrong |
| `app.js` | Shows that main message first |
| `style.css` | Styles the new message |

`index.html` stays as it is. `tests.html` and `README.md` also changed, so replace them before uploading to GitHub. Without the new `tests.html`, some old tests will fail.

Download each file, delete the old one and check the new name has no `(1)`. Then press **Ctrl+F5** on the page.

I've attached the files separately. **Replace `validator.js`, `app.js` and `style.css`** to fix the page, then `tests.html` and `README.md` before you upload to GitHub. Leave `index.html` as it is.

---

## 👤 Human

whats the next step after the app creation

---

## 🤖 Claude

<details>
<summary>💭 Thinking</summary>



</details>

**Publish it, then record the video.** The deadline is **tonight at 11:59 pm**, about 7 hours from now, so aim to submit by 10 pm.

**1. Put the code on GitHub (20 minutes)**
- On github.com, create a **public** repository named `cin-checker`.
- Choose **Add file → Upload files** and drag in `index.html`, `style.css`, `validator.js`, `app.js`, `tests.html` and `README.md`.
- Click **Commit changes**.

**2. Make it live (10 minutes)**
- Go to **Settings → Pages → Deploy from a branch**, choose **main** and **/ (root)**, and save.
- Wait a few minutes, then open the link on your phone and in a private window.
- Add `tests.html` to the end of the link and check that it says **All 27 tests passed**.

**3. Add your AI chats (20 minutes)**
- Export **every** chat as `.md`: this one, the build chat and the research chat.
- Open each file and check that your messages appear in full.
- In the repository, choose **Add file → Create new file**, type `ai-chats/notes.md`, add a line of text and commit. This creates the folder.
- Open that folder and upload the chat files.
- Keep the share link for each chat too.

**4. Record the video (about 1 hour with practice)**
Share your screen with your camera on, for about 5 minutes and without a script:
- Show the page using a valid CIN, an LLPIN, a wrong entry and an empty box.
- Trace one example: `app.js` reads the box, `validator.js` checks it, and `app.js` shows the result.
- Explain one decision, one AI mistake and how you fixed it.

**5. Submit**
From the **Send your work** tab, send the live link, repository link, chat links and video. If the video is a link, check that it opens in a private window.

**Start with step 1**, and send me a screenshot if anything looks wrong.

---

## 👤 Human

I Added it to my github and now i want to make it live in vercel or lovable

---

## 🤖 Claude

<details>
<summary>💭 Thinking</summary>



</details>

**Use Vercel.** Your site is plain files, so it can go online as it is. Lovable is mainly for building apps with AI, and could add extra steps or change your code.

1. Go to **vercel.com** and choose **Sign Up → Continue with GitHub**. Pick the free **Hobby** plan.
2. Click **Add New → Project**.
3. Find your `cin-checker` repository and click **Import**. If it's not listed, use the option to give Vercel access to it.
4. Set these:
   - **Framework Preset:** Other
   - **Root Directory:** leave as it is
   - **Build and Output settings:** leave empty
5. Click **Deploy** and wait about a minute.

**Then check the link**
- On the project page, copy the address under **Domains**, such as `cin-checker-xxxx.vercel.app`. Submit this one, not a longer deployment link, which may ask visitors to sign in.
- Open it in a **private window** and on your phone.
- Click **Try an example**, then **Check numbers**.
- Add `/tests.html` to the address. It should say **All 27 tests passed**.

**If something goes wrong**
- **404 page:** `index.html` must be at the top level of the repository, not inside another folder.
- **No styling or button not working:** check that `style.css`, `validator.js` and `app.js` are beside it, with those exact names.
- **Old error messages or failed tests:** upload the newest `validator.js`, `app.js`, `style.css` and `tests.html` to GitHub. Vercel updates by itself.

Once it works, move on to the **AI chats**, then the **video**.

---

## 👤 Human

Use each chat’s Share button and paste that link, one on each line, up to 10. The address in your browser bar is private. Also save each chat as a Markdown file (.md) in a folder named ai-chats in your repository, with a chat-export browser extension. We don’t accept a project without it: we can’t always open share links, and a chat we can’t read counts as not sent

---

## 🤖 Claude

<details>
<summary>💭 Thinking</summary>



</details>

Each chat needs **two things: a share link and a `.md` file.** That includes this chat, the research and build chats on your other account, and any other AI you used for this task.

**1. Share links**
- On a laptop, open the chat on claude.ai and click **Share**, near the top right.
- Choose the option that lets **anyone with the link** view it, then copy the link.
- Paste the links into the form, **one per line**. Don't use the address from the browser bar.
- Open each link in a private window to check that it works.

**2. Markdown files**
- In Chrome, open the **Chrome Web Store**, search for **"Claude chat export Markdown"** and install one with good reviews. It will be able to read your chats, so remove it after submitting.
- Open each chat, scroll to the top so it loads fully, and export as **Markdown**.
- Name the files clearly, such as `01-research.md`, `02-build.md` and `03-guidance.md`.
- Open each file and check that **your messages appear in full**. Don't edit them.

**3. Upload to GitHub**
- If you don't have an `ai-chats` folder yet, choose **Add file → Create new file**, type `ai-chats/notes.md`, add a line and commit.
- Open the folder, choose **Add file → Upload files**, drag in the chat files and commit.

**Before sharing:** your repository is public, so anyone can read these chats. Check for passwords or personal details, and tell me if you find any.

**Export this chat last**, just before you submit, so it includes as much as possible. Record your video first if you have questions about it, then share and export.

---

