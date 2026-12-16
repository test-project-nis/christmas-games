# Office Christmas Games

A static, host-operated website with two games:

- **Guess the Word:** Team A and Team B alternate across 20 questions. The host reveals answers and records correct or incorrect guesses.
- **Secret Santa – Office Rapid Fire:** Choose one of eight participant sets. Each has eight questions with three options. The host starts a 10-second timer and awards up to three points per question. Participants may also give their own answer. Suggested maximum: 24 points.
- Game 3 is reserved for a future game.

## Run locally

From this directory run `python3 -m http.server 8000` and open http://localhost:8000. Serve the files with a web server because the games load JSON question files.

## Deploy on Vercel

Push all files to the root of the GitHub repository. Import the repository in Vercel, select the **Other** framework preset, and deploy without a build command. No packages or environment variables are required.

Scores live only in the browser and reset when a game restarts or the page reloads. Guess the Word answers are part of the website files; use it as a host-operated game rather than a secure quiz. Rapid Fire scores are shown at the end of each participant's set; record scores externally if comparing participants.
