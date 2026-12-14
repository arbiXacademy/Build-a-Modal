# Modal From Scratch

A simple modal (popup) built with plain HTML, CSS and JavaScript. No libraries, no frameworks.

▶️ **Watch the tutorial:**  https://youtu.be/VMpH4oISeVI

## Features

- Opens with a button click
- Closes with the **×** button or the **GOT IT** button
- Closes when you click outside the modal
- Closes with the **Escape** key
- Smooth fade and slide animation using only CSS

## Technologies

- HTML5
- CSS3 (Flexbox, `position: fixed`, transitions)
- JavaScript (DOM, classList, event listeners)

## Getting Started

1. Clone the repository:

   ```bash
   git clone https://github.com/arbiXacademy/Build-a-Modal
   ```

2. Open the project folder.
3. Open `index.html` in your browser. No installation or build step is needed.

## How It Works

The modal is hidden by default with `opacity: 0` and `visibility: hidden`. JavaScript adds or removes a `show` class on the overlay, and CSS handles the rest.

```js
function openModal() {
  overlay.classList.add("show");
}

function closeModal() {
  overlay.classList.remove("show");
}
```

## What You Will Learn

- How to center an element with Flexbox
- How to show and hide elements with a CSS class
- How to handle click and keyboard events in JavaScript
- How to use `event.target` to detect clicks outside an element

## Challenge

Turn this modal into a **delete confirmation** with **Cancel** and **Delete** buttons.

## Author

**Arbix Academy**: tutorials on web development, explained simply.

## License

This project is free to use for learning and practice.