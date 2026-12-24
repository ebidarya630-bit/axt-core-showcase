# AXT CORE Arcade

**20 original mini-games built as AXT CORE source files (.xtcr).**

All games live together in this dedicated directory so GitHub visitors, reviewers, and language tooling can inspect the game collection independently from productivity applications.

## Game index

| # | Game | How to play |
|---:|---|---|
| 1 | [Tic-Tac-Toe](tic-tac-toe.xtcr) | Two players connect three marks. |
| 2 | [Rock Paper Scissors](rock-paper-scissors.xtcr) | Play against the computer. |
| 3 | [Number Guess](number-guess.xtcr) | Find the hidden number from 1 to 100. |
| 4 | [Memory Match](memory-match.xtcr) | Match all emoji pairs. |
| 5 | [Reaction Test](reaction-test.xtcr) | Tap when the target turns green. |
| 6 | [Click Challenge](click-challenge.xtcr) | Score as many clicks as possible in ten seconds. |
| 7 | [Word Scramble](word-scramble.xtcr) | Unscramble the hidden word. |
| 8 | [Mini Hangman](hangman.xtcr) | Guess the hidden word before attempts run out. |
| 9 | [Math Rush](math-rush.xtcr) | Solve as many sums as possible in thirty seconds. |
| 10 | [Color Match](color-match.xtcr) | Match the displayed color name. |
| 11 | [Whack-a-Mole](whack-a-mole.xtcr) | Hit the mole before time runs out. |
| 12 | [Snake](snake.xtcr) | Guide the snake, eat food, and avoid collisions. |
| 13 | [Pong](pong.xtcr) | Control a paddle and return the ball. |
| 14 | [Mini Maze](maze.xtcr) | Navigate from the start to the goal. |
| 15 | [Simon Says](simon.xtcr) | Repeat the growing color sequence. |
| 16 | [Dice Duel](dice-duel.xtcr) | Roll against the computer and compare totals. |
| 17 | [Coin Streak](coin-streak.xtcr) | Predict heads or tails and build a streak. |
| 18 | [Connect Four](connect-four.xtcr) | Connect four discs before the other player. |
| 19 | [Higher or Lower](higher-lower.xtcr) | Predict whether the next number is higher or lower. |
| 20 | [Word Chain](word-chain.xtcr) | Each word starts with the last letter of the previous word. |

## Technical notes

- Every game is a standalone .xtcr file using the <core> document structure.
- Browser-native HTML, CSS, and JavaScript are compiled through the AXT CORE web runtime.
- Games do not require accounts, servers, or a database.
- Keyboard controls are used where appropriate; Snake and Mini Maze use the arrow keys.
- The collection is validated by the repository npm test workflow.
- This folder is a curated directory, not a claim that every game has been independently browser-playtested on every device.
