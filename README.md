# DeJong Research Group — Website (basic)

A simple static website. Plain HTML only — no JavaScript, no build step, no external
files. Each page is self-contained (its styling is inside the page), so it cannot end
up unstyled even if uploaded one file at a time.

## Files (keep them all at the repository ROOT)
- index.html, research.html, people.html, publications.html, teaching.html
- .nojekyll  (empty; tells GitHub Pages to serve files as-is)
- README.md

## Edit
Open any .html file and replace the text. Look for `EDIT` comments and `[Name]` /
`[position]` placeholders. To change the look, edit the `<style>` block at the top of
each file (it is the same in every file).

## Deploy to GitHub Pages
1. Put ALL the files at the top level of your repo (you should see index.html on the
   repo's main page, not inside a folder).
2. Settings -> Pages -> Source: "Deploy from a branch", branch `main`, folder `/ (root)`.
3. Wait ~1-2 minutes. Project-site URL: https://<username>.github.io/<repo>/
