# Jervey Benitez — Online CV
This repository contains the source code for my personal CV website, built using HTML and CSS and deployed through GitHub Pages.

## 📄 About
This CV highlights my experience as a:
- Software Developer  
- IT Manager  
- Network Systems Administrator  
- AI Workflow Automation Specialist  

## 📬 Contact
Email: jerveybenitez@gmail.com  
CV Link: https://jerveybenitez.github.io/cv/  
Phone: 0921-562-5242  
Location: Iligan City, Philippines

## 🖨️ Updating the PDF
The **Download PDF** button links to `Jervey_Benitez_CV.pdf`, a file kept in this repo.
After editing `index.html` or `styles.css`, rebuild it with your installed Chrome or Edge (no npm install needed):

```
node build-pdf.mjs
```

Then commit the new PDF. The A4 print layout is the `@media print` section of `styles.css`, so Ctrl+P > Save as PDF gives the same result.
