const API = "http://13.232.35.60:5000/api/auth/login";

console.log("✅ login.js loaded");

document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("loginBtn");

  btn.addEventListener("click", async () => {
    console.log("👉 Login button clicked");

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    if (!email || !password) {
      alert("Please enter email and password");
      return;
    }

    console.log("🚀 Sending request to:", API);

    try {
      const res = await fetch(API, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ email, password })
      });

      console.log("📡 Response status:", res.status);

      const data = await res.json();
      console.log("🔍 Response data:", data);

      if (data.token) {
        alert("✅ Login successful");
        localStorage.setItem("token", data.token);

        // redirect
        window.location.href = "index.html";
      } else {
        alert("❌ Login failed: " + (data.message || "Invalid credentials"));
      }

    } catch (err) {
      console.error("🔥 Error:", err);
      alert("Backend not reachable or CORS issue");
    }
  });
});
