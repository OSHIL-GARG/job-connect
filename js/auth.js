document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("[data-toggle-password]").forEach(btn => {
    btn.addEventListener("click", () => {
      const input = btn.parentElement.querySelector("input");
      input.type = input.type === "password" ? "text" : "password";
    });
  });

  document.querySelectorAll("[data-role-box]").forEach(box => {
    box.addEventListener("click", () => {
      document.querySelectorAll("[data-role-box]").forEach(b => b.classList.remove("active"));
      box.classList.add("active");
      const role = box.querySelector("input").value;
      const companyFields = document.getElementById("companyFields");
      if (companyFields) companyFields.style.display = role === "recruiter" ? "block" : "none";
    });
  });

  const registerForm = document.getElementById("registerForm");
  if (registerForm) registerForm.addEventListener("submit", registerUser);

  const loginForm = document.getElementById("loginForm");
  if (loginForm) loginForm.addEventListener("submit", loginUser);
});

function registerUser(e) {
  e.preventDefault();
  const name = document.getElementById("regName").value.trim();
  const email = document.getElementById("regEmail").value.trim().toLowerCase();
  const password = document.getElementById("regPassword").value;
  const confirm = document.getElementById("regConfirmPassword").value;
  const role = document.querySelector("input[name='role']:checked").value;
  const companyName = document.getElementById("companyName").value.trim();
  const companyWebsite = document.getElementById("companyWebsite").value.trim();

  if (!name || !email || !password || !confirm) return alert("Please fill all required fields.");
  if (password.length < 6) return alert("Password must be at least 6 characters.");
  if (password !== confirm) return alert("Password and confirm password do not match.");
  if (role === "recruiter" && !companyName) return alert("Please enter company name.");

  const users = getData(KEYS.users);
  if (users.some(u => u.email === email)) return alert("This email is already registered.");

  const user = { id: uid("user"), name, email, password, role, phone:"", skills:"", resume:"" };
  if (role === "recruiter") {
    user.companyName = companyName;
    user.companyWebsite = companyWebsite;
    user.location = "";
  }
  users.push(user);
  setData(KEYS.users, users);
  alert("Account created successfully. Please login.");
  window.location.href = "login.html";
}

function loginUser(e) {
  e.preventDefault();
  const email = document.getElementById("loginEmail").value.trim().toLowerCase();
  const password = document.getElementById("loginPassword").value;
  if (!email || !password) return alert("Please enter email and password.");

  const user = getData(KEYS.users).find(u => u.email === email && u.password === password);
  if (!user) return alert("Invalid email or password. Try demo: oshil@gmail.com / 123456 or recruiter@gmail.com / 123456");

  setLoggedInUser(user);
  alert("Login successful.");
  window.location.href = user.role === "candidate" ? "candidate-dashboard.html" : "recruiter-dashboard.html";
}
