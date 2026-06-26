# SDM Lab Website

Research group website for the **Structural Dynamics & Monitoring Laboratory** at UC Berkeley.

## Structure

```
sdmlab/
├── index.html        # Main page
├── css/
│   └── style.css     # All styles (Berkeley color scheme)
├── js/
│   ├── data.js       # ← EDIT THIS to update lab content
│   └── main.js       # Renders data, handles interactions
├── images/           # Add photos here (team, plots, etc.)
└── README.md
```

## How to update content

All lab content lives in **`js/data.js`**. No HTML or CSS knowledge needed.

### Add a team member
Open `js/data.js` and add an entry to `TEAM`:
```js
{
  name: "Dr. New Person",
  initials: "NP",          // 2 letters shown in avatar
  role: "postdoc",         // "pi" | "postdoc" | "phd" | "master" | "staff"
  title: "Postdoctoral Researcher"
}
```

### Add a publication
Add an entry to `PUBLICATIONS`:
```js
{
  year: 2025,
  title: "Your paper title here",
  authors: "A. Author, B. Author",
  venue: "Journal of Structural Engineering",
  doi: "https://doi.org/10.xxxx/xxxxx",  // leave "" if none
  type: "journal"  // "journal" | "conference"
}
```

### Add a research project
Add an entry to `PROJECTS`:
```js
{
  tag: "Topic area",
  name: "Short project title",
  description: "One or two sentences describing the project."
}
```

### Add a news item
Add an entry to `NEWS`:
```js
{
  date: "June 2025",
  headline: "Short headline here",
  body: "A sentence or two about what happened."
}
```

### Update lab stats (hero section)
Edit the `stats` field in the `LAB` object at the top of `data.js`.

---

## Deploy to GitHub Pages

1. Push this folder to a GitHub repository.
2. Go to **Settings → Pages**.
3. Under **Source**, select `main` branch and `/ (root)`.
4. Your site will be live at `https://yourusername.github.io/repo-name/`.

## Add team photos

1. Place photos (square, at least 200×200px) in the `images/` folder.
2. In `main.js`, in the team rendering loop, replace the initials avatar with:
```html
<img src="images/yourname.jpg" alt="Name" style="width:54px;height:54px;border-radius:50%;object-fit:cover;" />
```
