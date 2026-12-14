# Minglai Shao — Academic Homepage

A complete English-language static website for GitHub Pages.
No Jekyll, Ruby, npm, backend, or build step is required.

## Publish

1. Extract the ZIP locally.
2. Upload the **contents** of this folder to the root of your existing website repository. Upload the folders with their structure preserved; do not upload the ZIP itself or nest this folder inside the repository.
3. Replace the existing website files when prompted. Ensure both `index.html` and the hidden file `.nojekyll` are at the repository root.
4. In **Settings → Pages**, use **Deploy from a branch**, your publishing branch (previously `master`), and **/(root)**.
5. Commit the changes and wait for the Pages deployment to finish. The existing site address can stay unchanged.

The old `index.md`, `_config.yml`, `_layouts`, `_includes`, and `_data` files are not used by this static version. They can remain as a backup: `.nojekyll` disables Jekyll processing and `index.html` is the new entry point. Keep any existing domain configuration and verification files.

If your repository uses a custom build workflow instead of branch-based publishing, publish this folder as a static Pages artifact or switch to the branch-based setting above.

## Files and maintenance

- `index.html`: all visible content, including the profile, five research themes, 25 illustrated papers, additional results, honors, and team.
- `assets/css/profile.css`: layout, colors, typography, and responsive styles.
- `assets/js/site.js`: accessible image enlargement. Press Escape or select **Close image** to dismiss.
- `assets/images/papers/`: the 25 original paper figures.
- `teacher_shml.jpg`: the current profile portrait.
- `.nojekyll`: tells GitHub Pages to serve the files directly.

### Edit team members

Find `<section id="team"` in `index.html`.
Each member is an `<article class="member">` card.
Replace the sample member name and photograph, and add an email link only when a real public address is available.
Generic faculty/student/alumni cards are placeholders and can be replaced or removed.
There are no research-interest placeholders or missing-email messages.

To add a photo, create `assets/images/members/` and use a relative path such as:

```html
<img src="assets/images/members/jane-doe.jpg"
     alt="Jane Doe" width="480" height="480" loading="lazy">
```

To add a real email:

```html
<a class="email" href="mailto:jane@example.edu">jane@example.edu</a>
```

### Edit research content

Find `<section id="research"` in `index.html`.
Each research theme is a `<section class="project-block">`.
Each paper is an `<article class="paper-card">`.
Update the title, author list, venue, summary, paper URL, and original figure together.

Paper illustrations are taken from the corresponding publisher images or public author/proceedings PDFs. Original publication links remain on the paper cards. Figure captions and the separate source-table section have been removed from the visible website as requested.

## Validation

Checked: five themes with five papers each; local image, CSS, and script paths; English visible text; removal of the complete original index, source section and links, figure captions, and missing team information messages.

Local browser rendering was checked. No changes have been pushed to GitHub and no production deployment has been performed.
