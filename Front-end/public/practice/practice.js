const deck = [
  { welsh: "Bore da", english: "Good morning" },
  { welsh: "Diolch", english: "Thank you" },
  { welsh: "Os gwelwch yn dda", english: "Please" },
  { welsh: "Nos da", english: "Good night" },
];
const quiz = [deck[2], deck[0], deck[3], deck[1]];

const stepLabel = document.getElementById("step-label");
const progress = document.getElementById("progress");
const phrase = document.getElementById("phrase");
const translation = document.getElementById("translation");
const answers = document.getElementById("answers");
const feedback = document.getElementById("feedback");
const reveal = document.getElementById("reveal");
const next = document.getElementById("next");

let stage = "cards";
let position = 0;
let score = 0;

function render() {
  const complete = stage === "complete";
  const quizzing = stage === "quiz";
  const card = quizzing ? quiz[position] : deck[position];

  progress.max = deck.length * 2;
  progress.value = complete ? progress.max : position + (quizzing ? deck.length : 0);
  stepLabel.textContent = complete ? "Lesson complete" :
    `${quizzing ? "Quiz" : "Flashcard"} · ${position + 1} of ${deck.length}`;
  phrase.textContent = complete ? "Da iawn!" : card.welsh;
  translation.textContent = complete ? `Well done. You got ${score} of ${deck.length} right.` : card.english;
  translation.hidden = !complete;
  reveal.hidden = stage !== "cards";
  reveal.textContent = "Show meaning";
  reveal.setAttribute("aria-expanded", "false");
  feedback.textContent = "";
  answers.hidden = !quizzing;
  answers.replaceChildren();

  if (quizzing) {
    for (const { english } of deck) {
      const answer = document.createElement("button");
      answer.type = "button";
      answer.textContent = english;
      answer.setAttribute("aria-pressed", "false");
      answer.addEventListener("click", () => {
        const correct = english === card.english;
        if (correct) score += 1;
        for (const choice of answers.children) choice.disabled = true;
        answer.setAttribute("aria-pressed", "true");
        feedback.textContent = correct ? "Correct." : `The answer is ${card.english}.`;
        next.disabled = false;
        next.focus();
      });
      answers.append(answer);
    }
  }

  next.disabled = quizzing;
  next.textContent = complete ? "Practice again" :
    quizzing ? (position === quiz.length - 1 ? "See results" : "Next question") :
    (position === deck.length - 1 ? "Start quiz" : "Next card");
}

reveal.addEventListener("click", () => {
  translation.hidden = !translation.hidden;
  reveal.textContent = translation.hidden ? "Show meaning" : "Hide meaning";
  reveal.setAttribute("aria-expanded", String(!translation.hidden));
});

next.addEventListener("click", () => {
  if (stage === "complete") {
    stage = "cards";
    position = 0;
    score = 0;
  } else if (position === deck.length - 1) {
    stage = stage === "cards" ? "quiz" : "complete";
    position = 0;
  } else {
    position += 1;
  }
  render();
  phrase.focus();
});

render();
