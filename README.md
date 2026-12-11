# ✦ AI Study Buddy

A beginner-friendly AI study assistant that helps students understand topics, create revision notes, and practise with quizzes.

## ✨ Features
- **Explain:** beginner-friendly explanations with examples.
- **Quick notes:** concise revision notes.
- **Make a quiz:** five practice questions with an answer key.
- Responsive dark UI for desktop and mobile.
- API key is kept on the server in an environment variable, not in frontend code.

## 🧰 Tech Stack
HTML · CSS · JavaScript · Node.js · Express · Gemini API

## 🚀 Run locally

1. Install [Node.js](https://nodejs.org/).
2. Download or clone this repository.
3. Open the project folder in VS Code / terminal.
4. Install dependencies:

   ```bash
   npm install
   ```

5. Create a file named `.env` in the project root. Copy the contents of `.env.example` into it.
6. Add your Gemini API key to `.env`:

   ```env
   GEMINI_API_KEY=your_key_here
   ```

   Keep this key private. Never commit `.env` to GitHub. The app can also run without a key in clearly labelled demo mode.

7. Start the app:

   ```bash
   npm start
   ```

8. Open `http://localhost:3000`.

## 🔐 Security
- The API key is read by the Node.js server only.
- `.env` and `node_modules` are excluded using `.gitignore`.
- Never paste API keys into `public/app.js`, screenshots, README files, or public GitHub commits.
- Review the AI provider's current terms and age requirements before creating or using an API account.

## 📸 Screenshots
Add a screenshot of your running app here after you test it:

`![AI Study Buddy screenshot](screenshots/home.png)`

## 🛣️ Future Improvements
- Save notes in browser storage.
- Add subject categories (C programming, computer fundamentals, mathematics).
- Add quiz scoring and progress tracking.
- Add accessibility and language options.

## 👨‍💻 Author
**Ashish Yadav**  
BCA Student | Aspiring Software Developer | AI Enthusiast

---

*Built as a learning project to explore web development and AI integration.*
