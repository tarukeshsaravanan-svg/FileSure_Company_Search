# Robust efficient project for recruitment

| Field | Value |
| :--- | :--- |
| **Exported** | December 29, 2026 at 11:47 AM |
| **Model** | claude-sonnet-5-6 |
| **Messages** | 10 |
| **Source** | [View in Claude](https://claude.ai/chat/2e93e53e-89be-3a75-9acf-44b348eb3970) |

---

## 💬 Conversation

### 👤 User

**Attachment: Attachment** (txt · 4.7 KB)

> **Extracted content**
>
> Company search
> Thank you for applying to FileSure. This is your take-home project: one task, about 3 hours.
> 
> FileSure (filesure.in) holds the official records of every Indian company and LLP: master data, directors, financials, filings and the original MCA documents. A small team builds it with the best AI tools available.
> 
> Use AI. We expect it. Claude, ChatGPT, Cursor, Copilot, anything you like. We are not testing whether you can work without AI. We are testing how well you work with it: how you prompt it, how you check it, and what you make with it.
> 
> There is one task. It takes about 3 hours. Send everything from the [Send your work](https://careers.filesure.in/project/send) tab by Tuesday, 29 December at 11:59 pm India time.
> 
> The task: build a company search
> People rarely type a company’s name the way it’s registered. Build a search page over our list of 600 made-up companies that finds the right one anyway. It should:
> 
> Find companies by name, old name or company number, even with a spelling mistake
> Show enough to tell two similar companies apart
> Filter by state and status
> Make it clear when nothing matches, and what to try next
> [Download the company list (CSV)](https://careers.filesure.in/public/data/companies.csv)
> 
> Then put the page online on any free host (GitHub Pages, Vercel, Netlify, …).
> 
> How we assess the project. AI steering 35 points, system architecture 20, functionality 20, presentation 15 and design 10. We use automated checks and AI to assess submissions and rank qualified projects for interview slots. Design it as if it were going live on filesure.in tomorrow, for CAs, lawyers and business owners. We will judge:
> 
> How clear and pleasant it is to use, the first time, with no instructions
> Layout, typography, spacing and colour
> How it looks and works on a phone as well as on a laptop
> What it shows when the input is empty, wrong, or very long
> What to send
> Live link to the page. It must open for anyone, without signing in.
> Code repository. A public GitHub link, with all your code pushed.
> Your full AI chats. Every conversation you had with AI for this task, unedited. We read them to see how you prompt. For Claude.ai or ChatGPT, share links to the chats, and also save each chat as a Markdown file (.md) in a folder named ai-chats in your repository. Use a chat-export browser extension: it saves the whole chat as Markdown in one click. We need Markdown, not PDF or screenshots. Open the file and check it shows your own messages in full. Don’t ask the AI to write out the chat for you: that is a rewrite, not the chat. We can’t always open share links, and a chat we can’t read counts as not sent. For Claude Code, Cursor or another editor, export the chat history into that same folder.
> A video where you show us your project, as you would in a live interview. About 5 minutes, 10 at most. How to make it is just below.
> Without the AI chats and the video, the project is not reviewed.
> 
> The video: show us your project, as you would in a live interview
> Imagine we are sitting across from you and we say, “Show us what you built.” Share your screen, turn your camera on, and talk us through it. About 5 minutes is enough, 10 at most.
> 
> We’d like to hear the story of your project:
> 
> What you built. Open the page and use it, the way a customer would.
> How the parts connect. Trace one example from input to result. What could go wrong and how would you check it? You can use AI throughout. You don’t need to write or explain individual lines of code.
> The decisions you made. What did you choose, and why? What did you decide against?
> How you steered the AI. What did you ask for, and where did you have to change its direction?
> What the AI got wrong. Show us a real example.
> How you fixed it. How did you notice, and what did you do?
> Talk to us, don’t read to us. In an interview you wouldn’t read your answers from a page, so please don’t do it here, and don’t ask AI to write a script. A few points on paper are fine. So are pauses, small mistakes and simple English. You built this, so nobody can explain it better than you.
> 
> If you read from a script, we can’t take your project forward, because we can’t tell what you understand.
> 
> The next round: live, with your AI tools
> If we shortlist you, we meet for 30 minutes on a video call. You share your screen, and we ask you to change something in your own page, live, using whatever AI tools you like, while you talk us through it.
> 
> What we look at
> Does it work? We’ll search for misspelt names, old names and near-twins.
> Is it well designed? Would a first-time visitor understand it and enjoy it?
> How do you prompt? Clear asks, good context, steering the AI when it goes wrong, not just accepting its first answer.
> Do you understand what you built? Can you explain it simply?

**Attachment: Attachment** (txt · 4.6 KB)

> **Extracted content**
>
> Act as a senior full-stack developer, software architect, UI/UX designer, and search-engine specialist.
>
> I have received a take-home assignment from FileSure (filesure.in). I need you to build a complete, professional, production-quality company search application.
>
> This is a real hiring assessment. My ability to use AI, guide it, identify mistakes, and improve its output will be evaluated. Therefore, work as my technical development partner.
>
> PROJECT OBJECTIVE:
>
> Build a company search page using a dataset of 600 fictional Indian companies.
>
> CSV DATASET:
> https://careers.filesure.in/public/data/companies.csv
>
> REQUIREMENTS:
>
> 1. Search companies using their registered names.
> 2. Search using previous or former company names.
> 3. Search using company identification numbers.
> 4. Support spelling mistakes and approximate name matching.
> 5. Filter companies by state.
> 6. Filter companies by company status.
> 7. Display sufficient information to distinguish companies with similar names.
> 8. Show useful suggestions when no matching results are found.
>
> PHASE 1 – DATASET ANALYSIS
>
> Before writing code:
> - Download and inspect the CSV.
> - Identify all column names and data types.
> - Understand the structure of all 600 records.
> - Identify missing values, duplicates, and inconsistencies.
> - Determine which fields should be searchable and filterable.
> - Never fabricate company information.
>
> PHASE 2 – TECHNICAL ARCHITECTURE
>
> Prefer the following technology stack:
> - React
> - Vite
> - JavaScript
> - Tailwind CSS
> - Fuse.js for fuzzy search, if suitable.
>
> Choose an appropriate architecture that is lightweight, maintainable, and efficient.
>
> Explain the important technical decisions.
>
> PHASE 3 – IMPLEMENTATION
>
> Actually build the complete application.
>
> Include:
> - Professional search interface.
> - Intelligent fuzzy search.
> - Previous company name matching.
> - Company identification number matching.
> - State filters.
> - Company status filters.
> - Combined filtering and searching.
> - Clear/reset functionality.
> - Organised search results.
> - Helpful empty and no-result states.
> - Loading and error handling.
> - Responsive mobile and desktop layouts.
>
> Exact matches must rank higher than approximate matches.
>
> PHASE 4 – UI/UX DESIGN
>
> Design the application as though it will be integrated into filesure.in tomorrow.
>
> Target users:
> - Chartered Accountants.
> - Lawyers.
> - Business owners.
> - Financial and corporate professionals.
>
> The design must be professional, minimal, trustworthy, modern, and intuitive.
>
> Pay attention to:
> - Typography.
> - Spacing.
> - Alignment.
> - Colour consistency.
> - Visual hierarchy.
> - Search usability.
> - Result presentation.
> - Mobile responsiveness.
> - Accessibility.
>
> Avoid generic AI dashboard designs, unnecessary gradients, excessive animations, and clutter.
>
> PHASE 5 – TESTING
>
> Run the application and verify the following:
>
> - Exact name searches.
> - Partial name searches.
> - Misspelled names.
> - Previous company names.
> - Company identification numbers.
> - Similar company names.
> - State filtering.
> - Status filtering.
> - Combined filters.
> - Empty search.
> - Invalid input.
> - Extremely long input.
> - No-result scenarios.
> - Mobile responsiveness.
>
> Use actual records from the dataset.
>
> Identify bugs, fix them, and test again.
>
> Do not claim something works unless you have verified it.
>
> PHASE 6 – DEPLOYMENT
>
> Prepare the complete project for public deployment using Vercel, Netlify, or GitHub Pages.
>
> Create:
> - Complete source code.
> - package.json.
> - Configuration files.
> - Professional README.md.
> - Installation instructions.
> - Deployment instructions.
>
> The application must be publicly accessible without requiring visitors to sign in.
>
> If deployment requires my authentication, finish everything possible and give me the remaining steps.
>
> PHASE 7 – AI COLLABORATION
>
> Do not blindly accept your first implementation.
>
> Actively evaluate your work, identify weaknesses, and improve the application.
>
> When something fails:
> - Investigate the reason.
> - Explain the problem.
> - Implement a correction.
> - Verify that the correction works.
>
> Explain important decisions in simple language so I can understand and discuss the project during my interview.
>
> FINAL OBJECTIVE:
>
> Deliver a complete, functional, professional, responsive, and publicly deployable company search application that satisfies every requirement of FileSure's assignment.
>
> Do not simply give me a plan or tutorial.
>
> Actually build the project, execute it, test it, refine it, and prepare it for submission.
>
> START NOW:
>
> First download and inspect the CSV dataset. Report your findings and proposed architecture. Then proceed with actual implementation without waiting for unnecessary approvals.

**Attachment: companies.csv** (59.7 KB)

Hey claude i have to do a assignment in my dream company filesure where i have to meet the requirements which the recruitment team has specified. create a robust and efficient  project which will meet their standards. 

---

### 🤖 claude-sonnet-5-6

I'll start by checking your company list, then build and test the search page around what's actually in it.

The first test run found three problems: 8 exact names didn't come first, `!!!` returned all 600 companies, and `private limited` said nothing matched without explaining why. I'll check the cause.

One test still fails: symbols alone are treated as an empty search box. Fixing that and rerunning.

Your company search is built and in `company-search.zip`. All 1,890 search checks pass (numbers, exact names, former names, one swapped-letter typo per company), and I checked screenshots at laptop and phone widths. It isn't online yet, and I didn't try the filters or buttons in the browser, so click through those yourself.

I used plain JavaScript rather than React and Fuse.js: less to break, and easier to explain.

**Due tomorrow (Tuesday 29 December), 11:59 pm IST**

1. Unzip, create a public GitHub repo and push everything inside `company-search`.
2. In the repo, go to Settings → Pages → Deploy from a branch → `main`, `/ (root)`.
3. Open the live link on your phone and in a private window. Try misspellings, both filters, "Clear all" and copying a number.
4. Export this chat, and any other AI chats you used for the task, as Markdown into `ai-chats`. Check that your messages appear in full, add the share links, and push again.
5. Record the video.

**Understand these before recording**

- **How it connects:** the CSV is read, each company gets a match score, the filters narrow the list, and the results are shown.
- **A real AI mistake:** my first version ignored brackets, so searching "Aarohan Infra India" could put "Aarohan Infra (India)", a different company, first. Testing all 600 names caught it.
- **A key decision:** 600 companies share only 424 names, so each result shows the number, state, date, capital and status.
- **A limit:** the search runs in the browser, which wouldn't work for millions of records.

FileSure is also judging how you steer the AI, so don't stop at my version. Use it, note what feels wrong to you, and ask me to change it. Those requests will be your own decisions to talk about. Speak from your own notes in the video, since they reject scripted ones.

---

### 👤 User

Could You Make The Page Soo Designful And Attractive Making The Audience Queer And Get Facsinated

---

### 🤖 claude-sonnet-5-6

I'll give it a bolder look that still suits CAs and lawyers, and add one thing to spark curiosity: each company number broken into its parts, so visitors can see what it says.

The screenshot shows a bug: details on Active cards have turned teal, because an old status colour now applies to the whole card. Fixing it, then testing copy properly.

The page now has a much bolder look, and the new `company-search.zip` has the changes. If you've already pushed to GitHub, replace `index.html` and `app.js`.

- **Header:** a deep teal ledger-style banner with a large headline and the search box overlapping it.
- **Try-it buttons:** first-time visitors can test a typo, a former name or a company number in one tap.
- **Decoded company numbers:** each number is split into listing, industry code, state, year, company type and registration. The state and year parts match the data for all 600 companies.
- **Status colours:** each card has a coloured edge, with the status still written in words.

The search tests still pass. In the browser, the filters, "Clear all" and copying a number worked, and both screen widths fit without sideways scrolling.

For your video, this round gives you another real AI mistake: the redesign accidentally turned the text on Active cards teal, because an old status style applied to the whole card. A screenshot showed it, and removing that one line fixed it.

Open it on your own phone and tell me what you'd change, such as the colour or the headline. A choice that's yours will be much easier to defend in the interview.

---

### 👤 User

Now We Have To Run All Of 'em Together And Upload In Github

---

### 🤖 claude-sonnet-5-6

I can't sign in to your GitHub, so the upload is yours to do. It works in the browser, with no Git commands.

**1. Run it on your laptop**

Unzip `company-search.zip`, open a terminal inside the `company-search` folder (the one with `index.html`) and run:

```
python -m http.server 8000
```

Then open `http://localhost:8000`. All the files work together from that one command. Double-clicking `index.html` won't load the companies. If you have Node.js, `node test.js` runs the search tests.

**2. Upload to GitHub**

1. On github.com, click **+ → New repository**, name it `company-search`, choose **Public** and create it.
2. Click **uploading an existing file**.
3. Open your unzipped folder, select everything **inside** it and drag it in. Don't upload the zip itself.
4. Click **Commit changes**.

Check that `index.html`, `app.js`, `search.js` and `companies.csv` show on the repository's front page, not inside another folder.

**3. Put it online**

1. Go to **Settings → Pages**.
2. Under **Source**, choose **Deploy from a branch**, select `main` and `/ (root)`, then **Save**.
3. Wait a few minutes, then open `https://YOUR-USERNAME.github.io/company-search/`.

**4. Add your AI chats**

Export each chat as a `.md` file. In the repository, open `ai-chats` and use **Add file → Upload files**. If the `ai-chats` folder didn't upload, click **Add file → Create new file**, type `ai-chats/notes.md`, add a line of text and commit, then upload into it.

Before you upload a chat, read it through. The repository is public, so check it for personal details you don't want visible.

If the live page shows an error or stays on "Loading companies", send me a screenshot and the link.

---

### 👤 User

**Attachment: 1798467319804_image.png** (image/png · 76.0 KB)

the webpage is not working properly its showing like this and not proper

---

### 🤖 claude-sonnet-5-6

The empty dropdowns show that the page's script never started. I'll make the page say so instead of loading forever, and check that against the likely causes.

The page is stuck because its script never ran, so the company list was never read. The most likely cause is that `index.html` was opened by double-clicking it. Check the address bar.

**If it starts with **`file:///`

1. Open the `company-search` folder in File Explorer.
2. Click the folder's address bar, type `cmd` and press Enter.
3. Run `python -m http.server 8000` (if that isn't recognised, try `py -m http.server 8000`).
4. Keep that window open and go to `http://localhost:8000`.

**If it's a **`github.io`** link**

Your repository's front page needs `index.html`, `app.js`, `search.js` and `companies.csv` side by side. One of the two `.js` files is probably missing or inside another folder. Upload it, wait a few minutes, then press Ctrl+F5.

I've also updated `index.html` so it now explains the problem instead of showing "Loading companies…" forever. Replace your copy with the new one. In my test with a local server, "chandika textiles" found 5 companies.

If it still doesn't load, send me a screenshot that includes the address bar.

---

### 👤 User

**Attachment: 1798467741177_image.png** (image/png · 73.8 KB)

Theres Some Missing Elements And The Page Is Not Robustly Working Check Unto It.

---

### 🤖 claude-sonnet-5-6

The page is running from a server, but `app.js` or `search.js` isn't reaching the browser, so the dropdowns and results stay empty. Rather than guess why, I'll pack the code and company data into `index.html`, so there's nothing separate left to fail.

I rebuilt the page so the new `index.html` works on its own, with the code and all 600 companies inside it.

I tested a copy of that one file by itself. "chandini textiles" found 5 companies, both dropdowns filled, and the status filter, "Show more", "Clear all" and the former-name button worked.

**What to do now**

1. Download the new `index.html` and double-click it. You no longer need a server or any commands.
2. On GitHub, use **Add file → Upload files**, drop in the new `index.html` and commit. It replaces the old one.
3. Wait a few minutes, open your live link and press Ctrl+F5.
4. So your repository has all the code, also upload the contents of the new zip, including the `src` folder and `build.js`. You can then delete the old `app.js` and `search.js` from the front page.

**For your video**

This is a strong "what went wrong" example. The page depended on separate script files, one didn't load on your computer, and the dropdowns stayed empty. We added a clear error message, then packed everything into one file. I couldn't tell from the screenshot why the script failed, so don't claim a specific cause.

The trade-off is that after editing anything in `src`, you need to run `node build.js` to update the page. That works for 600 companies, but a real company register would need the data and search on a server.


---

*Exported by [AI Chat Exporter for Claude](https://github.com/TheRajatJain/ai-chat-exporter) · December 29, 2026 at 11:47 AM*
