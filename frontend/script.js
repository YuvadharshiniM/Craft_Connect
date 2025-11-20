document.getElementById("signupForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = (document.getElementById("name") || {}).value?.trim();
  const email = (document.getElementById("email") || {}).value?.trim();
  const password = (document.getElementById("password") || {}).value;
  const role = (document.getElementById("role") || {}).value?.toLowerCase();

  const payload = { name, email, password, role };
  const msgEl = document.getElementById("message");
  msgEl.textContent = "Submitting... (check console/network tab)";

  // Try several common register endpoints in case backend uses a different path
  const endpoints = ["/api/auth/register", "/auth/register", "/register", "/api/register"];
  let lastError = null;

  for (const url of endpoints) {
    try {
      console.log("Trying", url, payload);
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const contentType = res.headers.get("content-type") || "";
      let body = null;
      if (contentType.includes("application/json")) {
        body = await res.json();
      } else {
        body = await res.text();
      }

      console.log("Response from", url, res.status, body);

      if (res.ok || res.status === 201) {
        msgEl.textContent = "Signup successful. Server: " + (typeof body === "string" ? body : JSON.stringify(body));
        return;
      }

      // non-OK response: show server message and continue trying other endpoints
      msgEl.textContent = `Request to ${url} failed (status ${res.status}). See console/network for details.`;
      lastError = { url, status: res.status, body };
      // if 404 try next endpoint
      if (res.status === 404) continue;
      // for other errors, stop trying further
      return;
    } catch (err) {
      console.error("Network/error contacting", url, err);
      lastError = { url, error: err.message || String(err) };
      // try next endpoint
    }
  }

  // If we get here, all endpoints failed
  console.warn("All endpoints attempted. Last error:", lastError);
  msgEl.textContent = "All endpoints failed (see console). Check backend route and server logs. Last: " + JSON.stringify(lastError);
});

// Signup handler (runs on signup.html)
const signupForm = document.getElementById("signupForm");
if (signupForm) {
  signupForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = (document.getElementById("name") || {}).value?.trim();
    const email = (document.getElementById("email") || {}).value?.trim();
    const password = (document.getElementById("password") || {}).value;
    const role = (document.getElementById("role") || {}).value?.toLowerCase();
    const msgEl = document.getElementById("message");
    msgEl.textContent = "Submitting...";

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password, role }),
      });

      const contentType = res.headers.get("content-type") || "";
      let body;
      if (contentType.includes("application/json")) body = await res.json();
      else body = { message: await res.text() };

      console.log("Register response:", res.status, body);

      if (res.ok || res.status === 201) {
        msgEl.style.color = "green";
        msgEl.textContent = body?.message || "Signup successful. Redirecting to login...";
        // short delay to let user read message
        setTimeout(() => (window.location.href = "login.html"), 900);
      } else {
        msgEl.style.color = "red";
        msgEl.textContent = body?.message || `Signup failed (status ${res.status})`;
      }
    } catch (err) {
      console.error(err);
      msgEl.style.color = "red";
      msgEl.textContent = "Network error. Check backend.";
    }
  });
}
