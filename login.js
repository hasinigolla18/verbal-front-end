const signinTab = document.getElementById("signinTab");
const signupTab = document.getElementById("signupTab");
const signinForm = document.getElementById("signinForm");
const signupForm = document.getElementById("signupForm");

signinTab.onclick = () => {
  signinForm.classList.remove("hidden");
  signupForm.classList.add("hidden");
  signinTab.classList.add("active");
  signupTab.classList.remove("active");
};

signupTab.onclick = () => {
  signupForm.classList.remove("hidden");
  signinForm.classList.add("hidden");
  signupTab.classList.add("active");
  signinTab.classList.remove("active");
};

// After login/signup → gender page
signinForm.onsubmit = (e) => {
  e.preventDefault();
  window.location.href = "gender.html";
};

signupForm.onsubmit = (e) => {
  e.preventDefault();
  window.location.href = "gender.html";
};
