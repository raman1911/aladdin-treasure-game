# Treasure Unlock

A browser-based word puzzle game that teaches basic programming terms. Players unscramble three words to unlock a hidden treasure.

## Features

- Three jumbled-word puzzles, each with a hint
- Instant feedback for incorrect answers
- Accepts answers in any letter case, ignoring extra spaces
- Live score display
- Victory screen with a **Play again** option
- Scales to fit landscape phone screens

## How to Play

1. Read the jumbled letters and the hint.
2. Enter your answer in the box.
3. Select **Check**.
4. Solve all three puzzles to unlock the treasure.

## Getting Started

### Prerequisites

- A modern web browser
- [Visual Studio Code](https://code.visualstudio.com/) with the **Live Server** extension

### Run locally

1. Download or clone the project.
2. Open the project folder in Visual Studio Code.
3. Right-click `index.html` and select **Open with Live Server**.

## Project Structure

| File | Purpose |
|---|---|
| `index.html` | Entry point that loads the game |
| `sketch.js` | Game setup, drawing and victory screen |
| `js/Code.js` | Answers, jumbled words and hints |
| `js/Security.js` | Input boxes, buttons and answer checking |
| `js/System.js` | Answer comparison logic |
| `style.css` | Page styling |

## Built With

- HTML, CSS and JavaScript
- [p5.js](https://p5js.org/) 0.8.0 with the p5.dom library

## Future Improvements

- Additional puzzles and difficulty levels
- Sound effects
- A layout designed for portrait screens