# Office Christmas Games

A static website for the Office Christmas Guess the Word game. The host shares each question, reveals the answer after a guess, and marks it correct or incorrect. Teams A and B alternate, with ten questions each. Games 2 and 3 are placeholders.

## Run locally

From this directory, run `python3 -m http.server 8000` and open http://localhost:8000. Open the site in a browser rather than opening the file directly, because the game loads the questions file.

## Deploy on Vercel

1. Push these files to the root of a GitHub repository.
2. In Vercel, add a new project and import the repository.
3. Select the **Other** framework preset, use the repository root, and leave the build command empty. Deploy the project.

There are no package dependencies, environment variables, or build step. Scores are kept only in the browser and reset on reload. Answers are included in the website files: this is a host-operated game, not a secure multiplayer quiz.
