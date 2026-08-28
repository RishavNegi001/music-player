import { useState } from "react";

function Auth({ onLogin }) {
  const [mode, setMode] = useState("login");
  const [showPassword, setShowPassword] =
  useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [error, setError] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    setError("");

    if (!email || !password) {
      setError("Please fill in all required fields.");
      return;
    }

    if (mode === "signup") {

      if (!name) {
        setError("Please enter your name.");
        return;
      }

      if (password.length < 6) {
        setError("Password must contain at least 6 characters.");
        return;
      }

      if (password !== confirmPassword) {
        setError("Passwords do not match.");
        return;
      }

      const existingUser = JSON.parse(
        localStorage.getItem("musicPlayerUser")
      );

      if (
        existingUser &&
        existingUser.email === email
      ) {
        setError("An account with this email already exists.");
        return;
      }

      const user = {
        name,
        email,
        password
      };

      localStorage.setItem(
        "musicPlayerUser",
        JSON.stringify(user)
      );

      localStorage.setItem(
        "musicPlayerLoggedIn",
        "true"
      );

      onLogin(user);

    } else {

      const savedUser = JSON.parse(
        localStorage.getItem("musicPlayerUser")
      );

      if (!savedUser) {
        setError(
          "No account found. Please create an account first."
        );
        return;
      }

      if (
        savedUser.email !== email ||
        savedUser.password !== password
      ) {
        setError("Invalid email or password.");
        return;
      }

      localStorage.setItem(
        "musicPlayerLoggedIn",
        "true"
      );

      onLogin(savedUser);
    }
  };

  return (
    <div className="auth-page">

      <div className="auth-background"></div>

      <div className="auth-card">

        <div className="auth-logo">
          ♪
        </div>

        <h1>
          {mode === "login"
            ? "Welcome back"
            : "Create your account"}
        </h1>

        <p className="auth-subtitle">
          {mode === "login"
            ? "Sign in to continue listening."
            : "Join us and start listening to your music."}
        </p>

        <form onSubmit={handleSubmit}>

          {mode === "signup" && (
            <div className="input-group">

              <label>
                Full Name
              </label>

              <input
                type="text"
                placeholder="Enter your name"
                value={name}
                onChange={(e) =>
                  setName(e.target.value)
                }
              />

            </div>
          )}

          <div className="input-group">

            <label>
              Email
            </label>

            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
            />

          </div>

          <div className="input-group">

  <label>
    Password
  </label>

  <div className="password-wrapper">

    <input
      type={showPassword ? "text" : "password"}
      placeholder="Enter your password"
      value={password}
      onChange={(e) =>
        setPassword(e.target.value)
      }
    />

    <button
      type="button"
      className="password-toggle"
      onClick={() =>
        setShowPassword(!showPassword)
      }
    >
      {showPassword ? "Hide" : "Show"}
    </button>

  </div>

</div>

          {mode === "signup" && (
            <div className="input-group">

              <label>
                Confirm Password
              </label>

              <input
                type="password"
                placeholder="Confirm your password"
                value={confirmPassword}
                onChange={(e) =>
                  setConfirmPassword(e.target.value)
                }
              />

            </div>
          )}

          {error && (
            <div className="auth-error">
              {error}
            </div>
          )}

          <button
            type="submit"
            className="auth-submit"
          >
            {mode === "login"
              ? "Login"
              : "Create Account"}
          </button>

        </form>

        <div className="auth-divider">
          <span>OR</span>
        </div>

        <p className="auth-switch">

          {mode === "login"
            ? "Don't have an account?"
            : "Already have an account?"}

          <button
            onClick={() => {
              setMode(
                mode === "login"
                  ? "signup"
                  : "login"
              );

              setError("");
            }}
          >
            {mode === "login"
              ? " Sign Up"
              : " Login"}
          </button>

        </p>

      </div>

    </div>
  );
}

export default Auth;
