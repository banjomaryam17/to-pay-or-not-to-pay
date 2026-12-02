# To Pay or Not to Pay?

The legal and ethical dilemmas facing SMEs after a ransomware attack.
CA2 for Legal and Professional Issues, Dundalk Institute of Technology, 2026.

A static website (HTML, CSS and JavaScript). There is no build step and nothing to install.

## Files

| File | What it does |
| --- | --- |
| `index.html` | All the page content |
| `styles.css` | Layout, colours, light and dark mode |
| `script.js` | The interactive parts: tabs, the ransom timer, the utilitarianism switch, the Kant test, the Aristotle slider, the 72-hour clock, the risk toggle and citation links |

## Run it locally

Open `index.html` in a browser. Or, from this folder:

```bash
npx serve .
```

## Deploy on Vercel

1. Push this folder to a new GitHub repository.
2. Go to vercel.com, choose **Add New → Project**, and import the repository.
3. Leave the framework preset as **Other**. There is no build command and no output directory to set.
4. Click **Deploy**. Vercel gives you a link like `your-project.vercel.app` to send to your lecturer.

Every time you push to GitHub, Vercel redeploys automatically.

## Editing the text

All the text is in `index.html`. Each section starts with a comment, for example `<!-- ================= DILEMMA 1 ================= -->`.

Citations are links to the reference list, for example:

```html
<a class="cite" href="#ref-vodafone">(Vodafone Business, 2025, p. 8)</a>
```

The `href` must match the `id` of a reference in the References section.
