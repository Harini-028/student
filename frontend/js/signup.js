async function signup() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  try {
    const res = await fetch("http://localhost:5000/auth/signup", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ email, password })
    });

    const data = await res.json();

    if (data.success) {
      alert("Signup successful");
      window.location.href = "login.html";
    } else {
      alert(data.message);
    }

  } catch (error) {
    console.log(error);
    alert("Error connecting to server");
  }
}