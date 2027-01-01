# RITIKA. — Personal Portfolio Website

A modern, responsive personal portfolio built for **Ritika Deshmukh** (fictional 2nd-year Computer Science Engineering student at Meridian Institute of Technology, Pune) using **HTML5**, **Tailwind CSS**, and **Vanilla JavaScript**.

> All profile information, college details, achievements, contact addresses, and resume content are 100% fictional sample data.

## Project Structure

```text
├── index.html                  # Main semantic HTML5 layout (all 10 sections)
├── README.md                   # Customization & run guide
└── assets/
    ├── css/
    │   └── styles.css          # Aurora backdrop, glassmorphism, animations & tokens
    ├── js/
    │   ├── config.js           # Editable profile info, links & project URLs
    │   └── main.js             # Scroll-spy, mobile nav, modal, filters & form logic
    ├── images/
    │   ├── ritika-profile.jpg      # Hero portrait
    │   ├── about-workspace.jpg     # About section image
    │   ├── project-portfolio.jpg   # Personal Portfolio project mockup
    │   ├── project-ecommerce.jpg   # Element storefront project mockup
    │   └── project-food.jpg        # Gastro food ordering project mockup
    └── resume/
        └── Ritika-Resume.pdf   # Fictional sample resume PDF
```

## Running Locally

Start a local server from `d:\Project`:

```powershell
python -m http.server 5500 --bind 127.0.0.1
```

Then open **http://localhost:5500**.

## Customizing Details

- Edit personal details, email, social handles, and project URLs in `assets/js/config.js`.
- Replace `assets/resume/Ritika-Resume.pdf` with a custom resume PDF anytime.
- Update images inside `assets/images/`.
