
  // Initialize Netlify Identity (GoTrue)
  // Replace YOUR-SITE-NAME with your actual Netlify site URL once deployed
  const auth = new GoTrue({
    APIUrl: `${window.location.origin}/.netlify/identity`,
    setCookie: true,
  });

  const authBox = document.getElementById("auth-box");
  const protectedContent = document.getElementById("protected-content");
  const statusMsg = document.getElementById("status-msg");
  const signupForm = document.getElementById("signup-form");
  const loginForm = document.getElementById("login-form");
  const logoutBtn = document.getElementById("logout-btn");

  function setStatus(message, isError = false) {
    if (!statusMsg) return;
    statusMsg.textContent = message;
    statusMsg.style.color = isError ? "#dc2626" : "#059669";
  }

  function showApp(user) {
    if (authBox) authBox.style.display = "none";
    if (protectedContent) protectedContent.style.display = "block";
    // Save active email so your Progress Report & History continue to work
    if (user && user.email) {
      localStorage.setItem("sst_current_user", user.email);
    }
  }

  function showAuth() {
    if (authBox) authBox.style.display = "flex"; // or "block" depending on your layout
    if (protectedContent) protectedContent.style.display = "none";
    localStorage.removeItem("sst_current_user");
  }

  // 1. Check if student is already logged in when the page loads
  const existingUser = auth.currentUser();
  if (existingUser) {
    // Refresh session token to ensure it is still valid
    existingUser
      .jwt()
      .then(() => showApp(existingUser))
      .catch(() => showAuth());
  } else {
    showAuth();
  }

  // 2. SIGN UP (Triggers your Netlify identity-signup.js function)
  if (signupForm) {
    signupForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const email = document.getElementById("signup-email").value.trim();
      const password = document.getElementById("signup-password").value;
      const activationCode = document
        .getElementById("activation-code")
        .value.trim();

      setStatus("Verifying activation code with server...");

      try {
        // Send activation_code inside user_metadata so identity-signup.js can verify it
        await auth.signup(email, password, {
          activation_code: activationCode,
        });

        setStatus(
          "Account created! Please check your email to confirm your account, or log in."
        );
        signupForm.reset();
      } catch (err) {
        const msg =
          err?.json?.msg ||
          err?.json?.error_description ||
          err?.message ||
          "Sign up failed. Check your activation code.";
        setStatus(msg, true);
      }
    });
  }

  // 3. LOG IN
  if (loginForm) {
    loginForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const email = document.getElementById("login-email").value.trim();
      const password = document.getElementById("login-password").value;

      setStatus("Signing you in...");

      try {
        const user = await auth.login(email, password, true); // true = remember session
        setStatus("Welcome back!");
        loginForm.reset();
        showApp(user);
      } catch (err) {
        const msg =
          err?.json?.error_description ||
          err?.message ||
          "Invalid email or password.";
        setStatus(msg, true);
      }
    });
  }

  // 4. LOG OUT
  if (logoutBtn) {
    logoutBtn.addEventListener("click", async () => {
      const user = auth.currentUser();
      if (user) {
        try {
          await user.logout();
        } catch (err) {
          console.error("Logout error:", err);
        }
      }
      showAuth();
      setStatus("You have been logged out.");
    });
  }