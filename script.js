
// INTRO → QUESTIONS TRANSITION
setTimeout(() => {
  document.getElementById("intro").style.display = "none";
  document.getElementById("questions").classList.remove("hidden");
  showQuestion();
}, 4000);

// QUESTIONS LOGIC
const questions = [
  {
    text: "How did you know about Soul Sync?",
    options: ["Friends", "Social Media", "College", "Just exploring"]
  },
  {
    text: "How are you feeling right now?",
    options: ["Happy 😊", "Sad 😔", "Lonely 😶", "Calm 🌿"]
  },
  {
    text: "Do you enjoy listening to others?",
    options: ["Yes 💗", "I try 🌱", "I need someone to listen 🤍"]
  }
];

let current = 0;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const progressEl = document.getElementById("progress");

function showQuestion() {
  questionEl.innerText = questions[current].text;
  optionsEl.innerHTML = "";
  progressEl.innerText = `Step ${current + 1} of 3`;

  questions[current].options.forEach(option => {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    btn.innerText = option;
    btn.onclick = nextQuestion;
    optionsEl.appendChild(btn);
  });
}

function nextQuestion() {
  current++;
  if (current < questions.length) {
    showQuestion();
  } else {
    questionEl.innerText = "One more step to go… 🤍";
    optionsEl.innerHTML = "";
    progressEl.innerText = "Taking you to a safe space…";

    saveUser("Honey", "Happy");

    setTimeout(() => {
        window.location.href = "login.html";
    }, 2000);
}
}
// SAVE USER TO BACKEND
async function saveUser(name, mood) {
  try {
    const response = await fetch("http://localhost:5000/users", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name: name, mood: mood }),
    });

    const data = await response.json();
    console.log("Saved:", data);
  } catch (error) {
    console.error("Error saving user:", error);
  }
}