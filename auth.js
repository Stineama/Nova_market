function togglePassword(btnId, inputId){
  const btn = document.getElementById(btnId);
  const input = document.getElementById(inputId);
  if(!btn || !input) return;
  btn.addEventListener("click", () => {
    input.type = input.type === "password" ? "text" : "password";
  });
}
togglePassword("toggleLoginPassword","loginPassword");
togglePassword("toggleSignupPassword","signupPassword");
togglePassword("toggleSignupConfirmPassword","signupConfirmPassword");

const loginForm = document.getElementById("loginForm");
const signupForm = document.getElementById("signupForm");

if(signupForm){
  signupForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("signupName").value.trim();
    const email = document.getElementById("signupEmail").value.trim().toLowerCase();
    const phone = document.getElementById("signupPhone").value.trim();
    const password = document.getElementById("signupPassword").value;
    const confirmPassword = document.getElementById("signupConfirmPassword").value;
    if(!name || !email || !phone || !password || !confirmPassword) return showToast("Please complete all fields.", "error");
    if(password.length < 6) return showToast("Password must be at least 6 characters.", "error");
    if(password !== confirmPassword) return showToast("Passwords do not match.", "error");
    const users = getUsers();
    if(users.find((u) => u.email === email)) return showToast("An account with this email already exists.", "error");
    users.push({ id: Date.now(), name, email, phone, password });
    saveUsers(users);
    showToast("Account created successfully. Please log in.", "success");
    setTimeout(() => { window.location.href = "login.html"; }, 700);
  });
}
if(loginForm){
  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("loginEmail").value.trim().toLowerCase();
    const password = document.getElementById("loginPassword").value;
    const user = getUsers().find((u) => u.email === email && u.password === password);
    if(!user) return showToast("Invalid email or password.", "error");
    setCurrentUser({ id: user.id, name: user.name, email: user.email, phone: user.phone });
    showToast("Logged in successfully.", "success");
    setTimeout(() => { window.location.href = "index.html"; }, 700);
  });
}
mountCommonUi();
