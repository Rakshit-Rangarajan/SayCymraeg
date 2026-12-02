<div align="center">
  <img src="Front-end/app/icon.png" width="108" height="108" alt="SayCymraeg’s Welsh dragon badge">
  <h1>SayCymraeg</h1>
  <p><em>Bore da. Start with a little Welsh.</em></p>
  <p>Practice everyday Welsh with flashcards and a short quiz. The full application adds an Ollama-backed tutor, pronunciation practice, and learner accounts.</p>
  <p><a href="https://github.com/Rakshit-Rangarajan/SayCymraeg/releases/tag/v0.1.0-offline.1"><strong>Get the offline lesson</strong></a> · <a href="#feature-demos">Feature demos</a> · <a href="#run-the-full-application">Developer setup</a></p>
</div>

## Try one lesson

Extract `saycymraeg-offline-practice.zip` and open `index.html` in a browser. Flip four cards, answer four questions, and review your score. This lesson needs no internet connection, account, microphone, server, or AI model. From a source checkout, you can open [`Front-end/public/practice/index.html`](Front-end/public/practice/index.html) directly. The Next.js project also serves the same lesson at `/practice/index.html`.

## Feature demos

These clips show the released offline lesson. The still images provide a static view of the same screens.

| Flashcards | Quiz and results |
| --- | --- |
| ![A Welsh phrase is revealed and the learner advances through the cards](docs/media/flashcards.gif) | ![The learner answers quiz questions and sees the result](docs/media/quiz.gif) |
| [Flashcard screenshot](docs/media/flashcard.png) | [Quiz screenshot](docs/media/quiz.png) · [Mobile layout](docs/media/mobile.png) |

## Where each feature runs

| Feature | Runtime |
| --- | --- |
| Four phrases, flashcard reveal, four-question quiz, and score | Offline lesson with phrases stored in the browser bundle |
| Account, learner profile, progress, custom topics, and community chat | Full application with Firebase Authentication and Firestore |
| Conversation tutor and AI-generated flashcards | Flask calls an Ollama server with the `llama3.1` model |
| Listen and repeat | The full application uses gTTS for playback and Google recognition for recorded audio. It scores similarity between the transcript and the target phrase. |

The hosted API failed verification. The offline lesson above is the verified demo path while the hosted workflows are being restored.

## Architecture

```mermaid
flowchart LR
    File[Offline lesson files] --> Browser[Browser flashcards and quiz]
    UI[Next.js full application] --> Auth[Firebase Authentication]
    UI --> DB[Cloud Firestore]
    UI --> Flask[Flask API]
    Flask --> DB
    Flask --> Ollama[Ollama and Llama 3.1]
    Flask --> Speech[Google synthesis and recognition]
```

## Run the full application

Use Node.js 22 or later, pnpm 10, Python 3.12, and FFmpeg on `PATH` for decoding microphone recordings. Set up a dedicated Firebase project with Authentication and Firestore. Ollama and its weights are separate prerequisites for tutor chat and generated decks.

1. In `Back-end`, create a virtual environment with `python -m venv .venv`, activate it, and run `python -m pip install -r requirements.txt`. Set `GOOGLE_APPLICATION_CREDENTIALS` to the absolute path of the Firebase service account file, or use an untracked `serviceAccountKey.json` in `Back-end`.
2. Start the API with `python -m flask --app api run --host 127.0.0.1 --port 5001`. The local API reference is at `http://127.0.0.1:5001/api/docs/`.
3. For AI features, start Ollama locally and run `ollama pull llama3.1`. The Python client can also use a server configured with `OLLAMA_HOST`.
4. In `Front-end`, create `.env.local` with the browser configuration for the same Firebase project.

   ```dotenv
   NEXT_PUBLIC_FIREBASE_API_KEY=
   NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
   NEXT_PUBLIC_FIREBASE_PROJECT_ID=
   NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
   NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
   NEXT_PUBLIC_FIREBASE_APP_ID=
   NEXT_PUBLIC_API_URL=http://localhost:5001
   ```

5. Run `pnpm install --frozen-lockfile` and `pnpm dev`, then open `http://localhost:3000`. For microphone practice, grant audio access in the browser. Recorded audio is forwarded to Google recognition when you use the full app’s analysis feature.

<div align="center">
  <hr>
  <p><em>Cymru am byth.</em> · Built by <a href="https://rakshitr.co.in">Rakshit Rangarajan</a></p>
</div>
