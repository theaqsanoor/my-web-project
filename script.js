document.addEventListener("DOMContentLoaded", function () {
  // Mobile navigation menu
  const menuButton = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");
  if (menuButton && navLinks) {
    menuButton.addEventListener("click", function () {
      const open = navLinks.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(open));
      menuButton.textContent = open ? "✕" : "☰";
    });
    navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.textContent = "☰";
    }));
  }

  // Random Punjabi facts and sayings
  const sayings = [
    "Did you know? Phulkari is a famous embroidery tradition of Punjab.",
    "Did you know? The dhol is one of the best-known instruments in Punjabi folk music.",
    "Punjabi saying: 'Mehnat da phal meetha hunda hai' — the fruit of hard work is sweet.",
    "Did you know? Bhangra is a lively folk dance associated with Punjab's harvest celebrations.",
    "Punjabi saying: 'Jithe di khoti, othe aan khaloti' — things may return to where they began.",
    "Did you know? Giddha is a traditional folk dance performed by Punjabi women.",
    "Did you know? Waris Shah is celebrated for his poetic telling of Heer Ranjha."
  ];
  const sayingText = document.getElementById("saying-text");
  const refreshButton = document.getElementById("refresh-saying");
  if (sayingText && refreshButton) {
    refreshButton.addEventListener("click", function () {
      let next = Math.floor(Math.random() * sayings.length);
      const previous = Number(sayingText.dataset.index || -1);
      if (sayings.length > 1) while (next === previous) next = Math.floor(Math.random() * sayings.length);
      sayingText.dataset.index = String(next);
      sayingText.textContent = sayings[next];
    });
  }

  // Punjabi culture quiz
  const quizData = [
    { q: "Which traditional Punjabi folk dance is commonly associated with men?", options: ["Giddha", "Bhangra", "Kathak", "Luddi"], answer: "Bhangra", note: "Bhangra is a lively Punjabi folk dance traditionally associated with men." },
    { q: "What is the traditional dance commonly performed by Punjabi women?", options: ["Giddha", "Bhangra", "Jhumar", "Sammi"], answer: "Giddha", note: "Giddha is a traditional women's folk dance, often performed with boliyan." },
    { q: "Which musical instrument is strongly associated with Punjabi folk music?", options: ["Piano", "Dhol", "Saxophone", "Guitar"], answer: "Dhol", note: "The dhol is a double-sided drum heard at many Punjabi celebrations." },
    { q: "What is Phulkari?", options: ["A folk game", "A food", "Traditional embroidery", "A musical instrument"], answer: "Traditional embroidery", note: "Phulkari is a colourful embroidery tradition of Punjab." },
    { q: "Which dish is traditionally made with mustard greens?", options: ["Nihari", "Sarson da Saag", "Kheer", "Cholay"], answer: "Sarson da Saag", note: "Sarson da Saag is made mainly from mustard greens and is often served with makki di roti." },
    { q: "Who is famous for the Punjabi poetic version of Heer Ranjha?", options: ["Allama Iqbal", "Waris Shah", "Bulleh Shah", "Mian Muhammad Bakhsh"], answer: "Waris Shah", note: "Waris Shah's Heer is a landmark of Punjabi literature." },
    { q: "Which traditional game is popular in rural Punjab?", options: ["Kabaddi", "Baseball", "Golf", "Ice hockey"], answer: "Kabaddi", note: "Kabaddi is a well-known team sport in Punjab." },
    { q: "Which instrument is often played to accompany Bhangra?", options: ["Dhol", "Piano", "Harp", "Cello"], answer: "Dhol", note: "The energetic beat of the dhol is closely linked with Bhangra." },
    { q: "What is the name of the traditional Punjabi footwear often decorated with embroidery?", options: ["Khussa", "Clog", "Sneaker", "Boot"], answer: "Khussa", note: "Punjabi khussa is traditional footwear, often decorated with detailed designs." },
    { q: "Which language is central to Punjabi folk poetry and many traditional songs?", options: ["Punjabi", "Japanese", "French", "Arabic"], answer: "Punjabi", note: "Punjabi is the language of many folk songs, stories and poetic works." }
  ];

  const questionEl = document.getElementById("quiz-question");
  const optionsEl = document.getElementById("quiz-options");
  const feedbackEl = document.getElementById("quiz-feedback");
  const nextBtn = document.getElementById("quiz-next");
  const restartBtn = document.getElementById("quiz-restart");
  const scoreEl = document.getElementById("quiz-score");
  const progressEl = document.getElementById("quiz-progress");

  if (questionEl && optionsEl && feedbackEl && nextBtn && scoreEl && progressEl) {
    let index = 0, score = 0, answered = false;
    function renderQuestion() {
      answered = false;
      const item = quizData[index];
      questionEl.textContent = item.q;
      optionsEl.innerHTML = "";
      feedbackEl.textContent = "";
      nextBtn.disabled = true;
      nextBtn.textContent = index === quizData.length - 1 ? "See Result" : "Next Question →";
      progressEl.textContent = "Question " + (index + 1) + " of " + quizData.length;
      item.options.forEach(option => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "quiz-option";
        button.textContent = option;
        button.addEventListener("click", () => chooseAnswer(button, option));
        optionsEl.appendChild(button);
      });
      scoreEl.textContent = "Score: " + score;
    }
    function chooseAnswer(button, selected) {
      if (answered) return;
      answered = true;
      const item = quizData[index];
      const buttons = optionsEl.querySelectorAll("button");
      buttons.forEach(b => {
        b.disabled = true;
        if (b.textContent === item.answer) b.classList.add("correct");
      });
      if (selected === item.answer) {
        score++;
        feedbackEl.textContent = "Correct! " + item.note;
      } else {
        button.classList.add("wrong");
        feedbackEl.textContent = "Not quite. Correct answer: " + item.answer + ". " + item.note;
      }
      scoreEl.textContent = "Score: " + score;
      nextBtn.disabled = false;
    }
    nextBtn.addEventListener("click", () => {
      if (!answered) return;
      if (index < quizData.length - 1) {
        index++;
        renderQuestion();
      } else {
        questionEl.textContent = "Quiz completed — well done!";
        optionsEl.innerHTML = "";
        feedbackEl.textContent = "Your final score is " + score + " out of " + quizData.length + ".";
        nextBtn.hidden = true;
        if (restartBtn) restartBtn.hidden = false;
        progressEl.textContent = "Completed";
      }
    });
    if (restartBtn) restartBtn.addEventListener("click", () => {
      index = 0; score = 0; nextBtn.hidden = false; restartBtn.hidden = true; renderQuestion();
    });
    if (restartBtn) restartBtn.hidden = true;
    renderQuestion();
  }

  // Graceful image fallback if a source is unavailable.
  document.querySelectorAll(".card-image img").forEach(photo => {
    photo.addEventListener("error", function () {
      photo.parentElement.classList.add("image-missing");
      photo.hidden = true;
    });
  });

  // Scroll-to-top button
  const topButton = document.querySelector(".scroll-top");
  if (topButton) {
    window.addEventListener("scroll", () => topButton.classList.toggle("show", window.scrollY > 350));
    topButton.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  }
  document.querySelectorAll("[data-year]").forEach(item => item.textContent = new Date().getFullYear());
});
