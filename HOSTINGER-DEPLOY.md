# Deploy this site to Hostinger

## Why the site was blank

Hostinger only serves plain HTML/CSS/JS files. It cannot run "npm build" on
its own. Someone uploaded the raw project source (src folder, package.json,
etc) instead of the finished, built website files. A browser cannot read
that source code directly, so the page loaded empty. This guide uploads the
correct, already built files.

## Step 1: Log in to Hostinger

1. Go to hostinger.com and log in.
2. Open your hosting plan.
3. Click "File Manager".

## Step 2: Delete the wrong files

Inside `public_html`, delete these if present:

- `src` (folder)
- `package.json`
- `package-lock.json`
- `index.html`
- `.oxlintrc.json`
- `README.md`
- `vite.config.js`
- `public` (folder, if present)
- `.git` (folder, if present, may be hidden - turn on "show hidden files" in File Manager settings to see it)
- `node_modules` (folder, if present)

Select each item, click Delete, confirm.

## Step 3: Upload the correct files

1. Still inside `public_html`, click "Upload" and choose `dist-hostinger.zip`.
2. Wait for the upload to finish.
3. Right click `dist-hostinger.zip` in File Manager and choose "Extract".
4. Extract it directly into `public_html` (not into a new subfolder).
5. After extracting, you should see `index.html` and a folder named `assets`
   sitting directly inside `public_html` (not inside a `dist` folder).
6. Delete `dist-hostinger.zip` after extraction, it is no longer needed.

## Step 4: Check the site

1. Open the site's web address in your browser.
2. Hard refresh so old cached files don't hide the fix:
   - Windows: Ctrl + Shift + R
   - Mac: Cmd + Shift + R
3. The wedding site should now show properly, not a blank page.

## Important: every future change needs a rebuild

If anyone edits the website code later (colors, text, new pages), those
changes live in the source project, not in `public_html`. Before they show
up on the live site, someone must:

1. Run the build command again on the project.
2. Repeat Step 2 and Step 3 above with the new build output.

There is no automatic sync between the source code and Hostinger unless a
deployment pipeline is set up separately.
