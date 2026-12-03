# Sanjayram CK – Portfolio

Plain HTML, CSS and JavaScript. No build step.

## Run in VS Code
1. Open this folder (File > Open Folder).
2. Install the "Live Server" extension (VS Code will suggest it).
3. Right-click `index.html` > "Open with Live Server".

No extension? Run `npm start` in the terminal, or just double-click `index.html`.

## Structure
- `index.html`, `resume.html`, `projects.html`, `contact.html` – the four website pages
- `css/style.css` – styles and colors (edit the `:root` variables at the top)
- `js/main.js` – contact form
- `assets/` – favicon and images (put your photo and project screenshots in `assets/images/`)

## Add your photo
In `index.html`, replace `<div>SC</div>` inside `.polaroid` with:
`<img src="assets/images/photo.jpg" alt="Sanjayram CK" style="width:100%;aspect-ratio:4/5;object-fit:cover">`

## Deploy
Push to GitHub and import the repo in Vercel (framework: Other, no build command).

## Add the real resume
Replace `assets/Sanjayram_CK_Resume.pdf` with your latest PDF (keep the same file name).

## Change things (terminal)
Run from inside this folder.

    # Photo (any jpg/png path) – shows on the About page
    cp ~/Downloads/me.jpg assets/images/photo.jpg

    # Resume PDF – replace the file, keep the same name
    cp ~/Downloads/new-resume.pdf assets/Sanjayram_CK_Resume.pdf

    # Change email / phone everywhere (Mac/Linux; on Windows Git Bash works too)
    sed -i 's/sanjayramkumar.m@gmail.com/NEW@EMAIL.com/g' *.html js/main.js
    sed -i 's/90872 90049/NEW NUMBER/g' *.html

    # Change the accent color
    sed -i 's/#dcff2b/#ff6a3d/g' css/style.css

    # Save and publish
    git add . && git commit -m "Update portfolio" && git push

## Change things (manually)
- Text and links: open the page in VS Code and use Ctrl+F.
  - About / stats / hero text: `index.html`
  - Jobs, skills, education: `resume.html`
  - Project cards: `projects.html` (copy a whole `<a class="card">` block to add one)
  - Email form and contact details: `contact.html`
- Colors and fonts: top of `css/style.css` (`:root` variables).
- Project screenshot: in a card, replace `<div>NAME</div>` inside `.shot` with
  `<img src="assets/images/NAME.png" alt="NAME" style="width:100%">`
