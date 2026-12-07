# SUBARAM D — Portfolio

A responsive personal portfolio built with plain HTML, CSS, and JavaScript. It is designed for GitHub Pages and does not require a build step, backend, or paid service.

## Run locally

Open the project folder in a terminal and start a small local web server:

```powershell
py -m http.server 8000
```

Then visit [http://localhost:8000](http://localhost:8000). If the `py` command is unavailable, try:

```powershell
python -m http.server 8000
```

Use a local server rather than opening the HTML file directly when testing the resume check; browsers restrict `fetch()` requests on `file://` pages.

## Personalize the placeholders

- Replace `assets/images/profile-placeholder.svg` with your own portrait, or update the image path and alt text in `index.html`.
- Edit the education and certification placeholders in `index.html`.
- Add your real email in `script.js` (`contactEmail`). The static contact form validates and opens a prefilled email; it does not send data to a server.
- Add your PDF at `resume/resume.pdf`. The download links check that the PDF exists before navigating.
- Update each project's `data-technologies` attribute and technology text in `index.html` when its actual stack is known. Add or change the filter buttons in the same file to match.
- Replace project profile links with project-specific repository URLs and add demo links only when they are available.

## Publish with GitHub Pages

From the project directory, after connecting it to `https://github.com/subaramd24cs/subaramd24cs.github.io`:

```powershell
git init
git branch -M main
git remote add origin https://github.com/subaramd24cs/subaramd24cs.github.io.git
git add .
git commit -m "Build personal portfolio website"
git push -u origin main
```

If Git is already initialized, has a remote, or contains existing commits, do not repeat `git init` or replace the remote. Inspect the current repository first, then commit and push only your intended changes.

In GitHub, open **Settings → Pages**, choose **Deploy from a branch**, select `main` and `/(root)`, and save. GitHub Pages will publish the site at [https://subaramd24cs.github.io/](https://subaramd24cs.github.io/) after its deployment finishes.

## Structure

```text
.
├── index.html
├── style.css
├── script.js
├── assets/
│   ├── icons/
│   └── images/
├── projects/
├── resume/
└── README.md
```
