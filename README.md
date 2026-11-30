# SayCymraeg

![The Product Journal, Issue 01: SayCymraeg. A little more Welsh. The phrase Bore da means Good morning.](brand/cover.png)

**A practice room for Welsh learners.** Learn a phrase, say it out loud, then try it in a conversation.

[The feature](#01--the-feature) · [Field guide](#02--field-guide) · [Maker notes](#03--maker-notes) · [Build it](#04--build-it)

---

## 01 / The feature

### A language starts with hello.

A word can feel familiar on a flashcard and still disappear when it’s your turn to speak. SayCymraeg puts vocabulary, recall, pronunciation practice and conversation in the same place, so learners can use a phrase soon after they see it.

> **Bore da.** Welsh for **Good morning**.

[Phrase reference: National Centre for Learning Welsh](https://www.learnwelsh.cymru/news/welsh-learner-award-gives-hlehle-a-boost/)

<details>
<summary><strong>Flip the vocabulary card</strong> (short animation)</summary>

![An illustrative flashcard flips from the Welsh Bore da to its English meaning, Good morning. This is an illustration, not an app screenshot.](brand/phrasebook.gif)

</details>

---

## 02 / Field guide

| Desk | Try this |
|---|---|
| **Learn** | Flip between Welsh and English with a vocabulary deck. |
| **Recall** | Take a quiz before checking the card again. |
| **Speak** | Hear the phrase, then try the pronunciation activity. |
| **Converse** | Ask the AI tutor for a short Welsh exchange with English explanations. |

Start with one greeting and see if you can use it without looking back. Use the tutor for practice, not as an authority on translation or pronunciation.

## 03 / Maker notes

| Inside the app | Role |
|---|---|
| **Next.js + React** | Learner interface |
| **Flask** | Tutor, speech and other API routes |
| **Ollama + Llama 3.1** | Local language-model option for the tutor |
| **Firebase** | Authentication and community data |
| **gTTS + SpeechRecognition** | Pronunciation activity; separate from local model inference |

A local tutor model does not make the entire app offline. Firebase and speech features have their own requirements.

## 04 / Build it

Start with the [original setup notes](https://github.com/Rakshit-Rangarajan/SayCymraeg/blob/2cd6b004658dfc6235daf571f821814bc303217a/README.md#-getting-started). The checkout directories are named [`Front-end`](https://github.com/Rakshit-Rangarajan/SayCymraeg/tree/main/Front-end) and [`Back-end`](https://github.com/Rakshit-Rangarajan/SayCymraeg/tree/main/Back-end); use those names in terminal commands.

- Install the JavaScript and Python dependencies in their respective directories.
- Configure your own Firebase project and keep admin credentials outside source control.
- Pull `llama3.1` through Ollama before trying the tutor.
- Start the backend and frontend separately, using the original setup notes as a reference.

---

**The Product Journal / Issue 01** · SayCymraeg
