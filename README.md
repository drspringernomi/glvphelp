# GLVP Answers

A searchable help site for Gull Lake Virtual Partnership students and families. It's plain HTML, so there's nothing to install or build. Questions are matched in the visitor's browser, and nothing they type is saved or sent.

## Put it online

1. Unzip `glvp-answers.zip`, then open the folder so you can see `index.html`, `README.md`, `assets` and `content`.
2. On GitHub, select **+ > New repository**. Name it `glvp-answers`, choose **Public**, and select **Create repository**.
3. Select **uploading an existing file**. Drag in all four items from the folder, wait for them to finish, and select **Commit changes**.
4. Go to **Settings > Pages**. Under **Build and deployment**, set **Source** to **Deploy from a branch**. Choose `main` and `/(root)`, then **Save**.
5. Wait a few minutes and refresh. The address is `https://YOUR-USERNAME.github.io/glvp-answers/`.

`index.html` must sit at the top level of the repository, not inside another folder.

When staff have approved the answers, open `content/site.js`, change `draft: true` to `draft: false`, and commit. That removes the yellow bar.

## Change something

Open the file on GitHub, select the pencil, edit the words between the quotes or backticks, and commit. The site updates in a minute or two.

| To change | Edit |
|---|---|
| An answer, or the ways people might ask it | `content/faq.js` |
| A staff name, phone or email, or the "Who to contact" steps | `content/contacts.js` |
| Dates (also check answers that mention a date in `content/faq.js`) | `content/dates.js` |
| The Bedford schedule | `content/schedule.js` |
| Instructors and partners | `content/partners.js` |
| The course catalog | `content/courses.js` |
| A web address | `content/links.js` |
| The draft bar, the "last checked" date, example questions | `content/site.js` |

If a family says the search missed their question, add their wording to that answer's `also:` list in `content/faq.js`.

To send someone straight to one answer, use **Copy a link to this answer** on the page.

If the site goes blank after an edit, a quote or comma is probably missing. Open the file's **History** and restore the earlier version.

## Keep it private-safe

Everything in this repository is public, including old versions. Never add student names, photos, schedules, grades, login details or family stories, or an instructor's personal phone number, email or home address.

## Once a year

Update the handbook page numbers, course limits, contacts, dates, schedule, catalog, the year-specific addresses in `links.js`, and the "last checked" date.

Font: Atkinson Hyperlegible Next, SIL Open Font License (`assets/font-license.txt`).
