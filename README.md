# Circular Portfolio Animation

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-blue?style=for-the-badge&logo=github)](https://mrchandrayee.github.io/circular-portfolio-animation-1/)
[![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org) [![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org) [![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](./LICENSE)

A responsive, runnable recreation of the uploaded 19.87-second screen recording.

## Video content recreated
- Circular white portfolio spread with center seam
- About Me section and skill chips
- Projects: Eco-Dashboard and GreenStore
- Experience: Senior Developer and UI Designer
- Let's Talk contact panel and Email Me link
- Nilesh M / Frontend Engineer cover
- Thank You back cover
- 3D perspective, isometric tilt and rotating cover transition

## CSS declarations legible in the video
The video visibly shows these declarations:

```css
.scene {
  width: 100vw;
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  perspective: 2000px;
}

.book {
  position: relative;
  width: var(--radius);
  height: calc(var(--radius) * 2);
  transform-style: preserve-3d;
  /* Subtle isometric tilt */
  transform: rotateX(10deg) rotateY(-5deg);
  transition: transform 0.1s linear;
}
```

These visible rules are retained in the project, with responsive sizing added for smaller screens.

## Files
- `index.html` — portfolio pages and controls
- `style.css` — circular spread, 3D cover, responsive styling and transitions
- `script.js` — previous/next page state and cover controls

## Run locally
1. Extract the ZIP.
2. Open `index.html` in a browser, or use VS Code Live Server.
3. Use the arrow controls or the cover buttons to rotate through Cover, Portfolio and Thank You.

No npm packages or build tools are required.

## Source fidelity
The `.scene` and `.book` declarations above are transcribed from the visible CSS in the recording. Text and section names are recreated from what is legible on screen. Additional HTML, CSS and JavaScript are reconstructed to make the animation complete and interactive; this is not claimed to be the original source repository.

## 👨‍💻 Author

**mrchandrayee** · [GitHub](https://github.com/mrchandrayee)

## 📄 License

[MIT License](./LICENSE)
