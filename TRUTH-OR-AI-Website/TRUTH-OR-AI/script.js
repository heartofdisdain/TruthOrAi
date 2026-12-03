// Mobile navigation
const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuButton && navLinks) {
  menuButton.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
    menuButton.textContent = isOpen ? "✕" : "☰";
  });
}

// Fact-checking activity (only runs on resources.html)
const quizQuestions = [
  {
    title: "The Government Announcement",
    text: "A social media post claims that classes have been suspended nationwide tomorrow. It includes a screenshot but does not link to an official announcement. What should you do?",
    answers: [
      "A. Share it immediately so everyone knows.",
      "B. Check official government and school announcements.",
      "C. Believe it because many people have shared it."
    ],
    correct: 1,
    explanation: "Important announcements should be verified through official sources before being shared."
  },
  {
    title: "The Celebrity Video",
    text: "A video circulating online shows a famous person making a controversial statement. No reliable news organization or official account has confirmed it. What should you do?",
    answers: [
      "A. Believe the video because it looks realistic.",
      "B. Check its original source and look for reliable confirmation.",
      "C. Share it with friends for entertainment."
    ],
    correct: 1,
    explanation: "Videos can be manipulated or taken out of context. Their appearance alone does not establish authenticity."
  },
  {
    title: "The AI-Generated Image",
    text: "You see a realistic photograph online showing an unusual event. The post does not identify where or when it was taken. What should you do?",
    answers: [
      "A. Accept it as real because it looks like a photograph.",
      "B. Examine its source, context, and supporting reports.",
      "C. Assume every unusual photograph is AI-generated."
    ],
    correct: 1,
    explanation: "Realistic appearance is not enough to establish authenticity. Unusual details do not automatically prove AI generation either."
  },
  {
    title: "The AI-Generated Article",
    text: "An AI chatbot gives you an answer with several references, but you have not checked whether those references exist. What should you do?",
    answers: [
      "A. Use everything because AI provided references.",
      "B. Verify the references and compare the information with reliable sources.",
      "C. Copy the answer directly into your assignment."
    ],
    correct: 1,
    explanation: "AI-generated answers may contain inaccurate information or references. Independent verification is necessary."
  },
  {
    title: "The Viral Health Claim",
    text: "A popular social media post claims that a household ingredient can cure a serious illness. It provides no scientific evidence or medical references. What should you do?",
    answers: [
      "A. Follow the advice immediately.",
      "B. Share it because it has many likes.",
      "C. Check reliable medical and public health sources."
    ],
    correct: 2,
    explanation: "Popularity does not establish accuracy. Health-related claims should be checked against credible medical and public health information."
  }
];

const questionCount = document.getElementById("question-count");
const scoreLabel = document.getElementById("score-label");
const progress = document.getElementById("quiz-progress");
const questionTitle = document.getElementById("question-title");
const questionText = document.getElementById("question-text");
const answerOptions = document.getElementById("answer-options");
const feedback = document.getElementById("quiz-feedback");
const nextButton = document.getElementById("next-question");

if (questionCount && scoreLabel && progress && questionTitle && questionText && answerOptions && feedback && nextButton) {
  let currentQuestion = 0;
  let score = 0;
  let answered = false;

  function showQuestion() {
    const question = quizQuestions[currentQuestion];
    answered = false;
    questionCount.textContent = `QUESTION ${currentQuestion + 1} OF ${quizQuestions.length}`;
    scoreLabel.textContent = `SCORE: ${score}`;
    progress.style.width = `${((currentQuestion + 1) / quizQuestions.length) * 100}%`;
    questionTitle.textContent = question.title;
    questionText.textContent = question.text;
    feedback.hidden = true;
    feedback.textContent = "";
    answerOptions.innerHTML = "";

    question.answers.forEach((answer, index) => {
      const button = document.createElement("button");
      button.className = "answer-option";
      button.type = "button";
      button.textContent = answer;
      button.addEventListener("click", () => chooseAnswer(index));
      answerOptions.appendChild(button);
    });

    nextButton.disabled = true;
    nextButton.textContent = currentQuestion === quizQuestions.length - 1 ? "See my result →" : "Next question →";
  }

  function chooseAnswer(selectedIndex) {
    if (answered) return;
    answered = true;
    const question = quizQuestions[currentQuestion];
    const options = answerOptions.querySelectorAll(".answer-option");
    const isCorrect = selectedIndex === question.correct;

    if (isCorrect) score += 1;

    options.forEach((option, index) => {
      option.disabled = true;
      if (index === question.correct) option.classList.add("correct");
      if (index === selectedIndex && !isCorrect) option.classList.add("incorrect");
    });

    feedback.hidden = false;
    feedback.innerHTML = `<strong>${isCorrect ? "Correct!" : "Not quite. The best answer is " + String.fromCharCode(65 + question.correct) + "."}</strong>${question.explanation}`;
    scoreLabel.textContent = `SCORE: ${score}`;
    nextButton.disabled = false;
  }

  nextButton.addEventListener("click", () => {
    if (!answered) return;

    if (currentQuestion < quizQuestions.length - 1) {
      currentQuestion += 1;
      showQuestion();
    } else {
      questionCount.textContent = "ACTIVITY COMPLETE";
      progress.style.width = "100%";
      questionTitle.textContent = `You scored ${score} out of ${quizQuestions.length}!`;
      questionText.textContent = score === quizQuestions.length
        ? "Excellent work! You practiced checking sources, context, and evidence before accepting information."
        : "Good effort! Review the explanations and remember to check sources, context, and evidence before sharing information.";
      answerOptions.innerHTML = "";
      feedback.hidden = true;
      nextButton.disabled = false;
      nextButton.textContent = "Try again ↻";
      nextButton.onclick = () => {
        currentQuestion = 0;
        score = 0;
        nextButton.onclick = null;
        showQuestion();
      };
    }
  });

  showQuestion();
}
