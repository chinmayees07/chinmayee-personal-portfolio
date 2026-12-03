CHINMAYEE PORTFOLIO – NETLIFY FORM FIX
======================================

IMPORTANT: Upload the CONTENTS of this folder to the ROOT of your GitHub
repository. Do not upload this whole folder as a nested folder. The repository
root must directly contain index.html, contact.html, success.html, css/,
js/, images/, _redirects and netlify.toml.

PAGES
-----
index.html       Home
resume.html      Resume
biodata.html     Bio-data
projects.html    Projects
contact.html     Contact form
success.html     Shown after Netlify accepts a message
_redirects       Supports both /contact and /contact.html URLs
netlify.toml     Tells Netlify to publish the repository root

DEPLOYMENT / REDEPLOYMENT
-------------------------
1. In GitHub, open your chinmayee-personal-portfolio repository.
2. Ensure index.html is at the top level of the repository, not inside another
   folder. The repository file list should show index.html immediately.
3. Upload/replace all files from this folder at the repository root.
4. In Netlify, open the correct site connected to this repository.
5. Go to Forms (or Forms settings) and enable form detection.
6. Trigger a NEW deploy after enabling form detection. Netlify scans the
   deployed HTML during deployment; enabling detection alone is not enough.
7. Open Deploys and make sure the latest deploy is Published.
8. Open /contact.html or /contact and submit a test message.
9. After successful submission, the visitor is sent to /success.html.
10. Check Netlify > Forms > portfolio-contact for the stored submission.

HOW THE FORM WORKS
------------------
The form is a native HTML POST form with:
- name="portfolio-contact"
- method="POST"
- data-netlify="true"
- hidden form-name field with value "portfolio-contact"
- action="/success.html"

There is intentionally no JavaScript fake-success message. Netlify must accept
the POST before the visitor reaches the success page.

IF SUBMISSIONS STILL DO NOT APPEAR
----------------------------------
If Netlify > Forms does not list "portfolio-contact" after a fresh deploy,
Netlify has not detected the form. Check:
- Form detection is enabled for this exact Netlify site.
- The latest deploy is Published.
- contact.html is included in the published root.
- The deployed page source contains data-netlify="true".
- You deployed to Netlify, not Vercel or GitHub Pages.

Netlify Forms cannot collect messages on Vercel or GitHub Pages without a
separate form backend. Do not show visitors a success message until the
submission is actually accepted by the form service.

PRIVACY
-------
Form submissions are visible in the Netlify site's dashboard to people who
have access to that Netlify site. They are not displayed publicly on the
portfolio. Avoid asking visitors for sensitive personal or financial data.


LOCAL LIVE SERVER TESTING (HTTP 405 FIX)
----------------------------------------
VS Code Live Server is a static preview server. It cannot accept the POST
request required by Netlify Forms, so submitting a native Netlify form locally
can return HTTP 405. The updated js/script.js detects localhost/127.0.0.1 and
shows a clearly labelled DEMO confirmation instead. This local demo does NOT
send or store the message.

For real submissions:
1. Deploy the project to Netlify.
2. Enable Netlify form detection and redeploy.
3. Open the published Netlify contact page (not 127.0.0.1).
4. Submit a test message there.
5. Confirm it appears in Netlify > Forms > portfolio-contact.

On the deployed site the JavaScript does not intercept the form. The browser
posts it to Netlify and only then navigates to success.html.


EXPANDED PROJECT SHOWCASE
-------------------------
The Projects page now contains four project cards. Each card links to a
separate detail page:
- project-skincare.html
- project-cinebook.html
- project-registration.html
- project-portfolio.html

Before publishing, update each project page so that the status, your personal
contribution, technologies, completed features, screenshots and repository
links accurately reflect your actual work. Do not claim a feature is complete
unless you have implemented and tested it.
