# AI Meeting Summarizer (React + Vite)

This is a React.js app (using Vite and TypeScript) for summarizing meeting transcripts with AI and sending summaries via email.

## Features

- Upload or paste meeting transcript
- Enter custom summarization instructions
- Generate summary using Groq API (frontend only)
- Edit the generated summary
- Send summary via email using EmailJS (frontend only)
- Minimal UI with Tailwind CSS

## Getting Started

1. Install dependencies:

   ```sh
   npm install
   ```

2. Start the development server:

   ```sh
   npm run dev
   ```

3. Open [http://localhost:5173](http://localhost:5173) in your browser.

## Configuration

- Add your Groq API key and EmailJS credentials in the appropriate config files or environment variables as needed.

## Customization

- All logic runs in the browser; no backend required.
- You can further style the app using Tailwind CSS.

---

For Copilot instructions, see `.github/copilot-instructions.md`.
