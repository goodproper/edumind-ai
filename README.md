# EduMind AI
**SDG 4 - Quality Education.** A browser-first personalized learning capstone for computer science. Take a six-question diagnostic in Python, Web Development or SQL, rate confidence, and receive a recommended Foundation, Practice or Challenge pathway from a trained decision tree. Study original lessons, complete practice quizzes, review explanations, and save/export progress.

## Run locally
Open index.html in a modern browser, or run `python -m http.server 8000` and visit http://localhost:8000. No installation, API key, paid backend or database is required for the deployed app.

## AI and architecture
- `content.js`: 18 diagnostic questions, 9 lessons, 27 practice questions with explanations.
- `engine.js`: scoring, validated model inference and practice progression.
- `ml/train.py`: generates 6,000 synthetic profiles, labels them using a clear instructional rubric, and trains a stratified 80/20 decision tree.
- `model.js`: exported learned tree and evaluation metrics.
- `app.js`, `index.html`, `style.css`: responsive UI and localStorage history.
- `tests/engine.test.js`: Node test suite.
- `docs/`: actual app screenshots and submission guide.

The AI uses diagnostic correct count, confidence from 1 to 5, and longest incorrect streak. Foundation is low score (0-2) or consecutive errors >=3; Challenge is high score (5-6), confidence >=3 and longest streak <=1; otherwise Practice. A simple rule would suffice; the trained tree illustrates supervised ML. Practice progression is separate rule logic: all correct moves up one level, none correct moves down, otherwise stays. Results do not establish actual learner ability or learning gains. 100% held-out agreement on 1,200 synthetic profiles is not real student performance. No LLM generation.

## Reproduce
```bash
python -m pip install -r ml/requirements.txt
python ml/train.py
node tests/engine.test.js
```

## GitHub Pages
Create a new public repository named edumind-ai. Upload the contents of this directory, then select Settings > Pages > Deploy from a branch > main > / (root) > Save. Verify the live URL. No build step. Alternatively use Netlify manual deployment with the extracted folder.

## Privacy and scope
No data leaves the browser. Attempt history and unlocked levels persist in localStorage; Clear progress removes them. No personal name, email, or account required. Classroom usage would need a larger validated item bank, consent, accessibility testing and evaluation with real learners. Do not use the system for grading, placement or high-stakes decisions.

Reference: https://sdgs.un.org/goals/goal4
