import { useState } from "react";

export default function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    if (!email || !password) {
      alert("Enter email and password");
      return;
    }
    // Fake login success
    localStorage.setItem("loggedIn", "true");
    onLogin();
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-2xl shadow-md w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-center">OpsAgent Login</h2>

        <input
          className="w-full border px-4 py-2 rounded-lg mb-4"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          className="w-full border px-4 py-2 rounded-lg mb-6"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={handleLogin}
          className="w-full bg-green-500 text-white py-3 rounded-xl hover:bg-green-600"
        >
          Login
        </button>

        <p className="text-center text-gray-400 text-sm mt-4">
          Demo login – any email/password works
        </p>
      </div>
    </div>
  );
}
