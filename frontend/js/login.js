async function login() {
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();
  const errorBox = document.getElementById("errorMsg");
  const btn = document.getElementById("loginBtn");

  // clear previous error
  errorBox.innerText = "";

  if (!email || !password) {
    errorBox.innerText = "Please enter email and password";
    return;
  }

  try {
    // 🔄 loading state
    btn.innerText = "Logging in...";
    btn.disabled = true;

    const response = await fetch("http://localhost:5000/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ email, password })
    });

    const data = await response.json();

    if (data.success) {
      localStorage.setItem("loggedInUser", email);

      // ✅ redirect
      window.location.href = "dashboard.html";

    } else {
      errorBox.innerText = data.message || "Invalid email or password";
    }

  } catch (error) {
    errorBox.innerText = "Server error. Try again later.";
  } finally {
    btn.innerText = "Login";
    btn.disabled = false;
  }
}