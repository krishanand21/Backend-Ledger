import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";

function Login() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
        const response = await fetch("http://localhost:3000/api/auth/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                email,
                password
            })
        });

        const data = await response.json();

        console.log(data);
        

        if (!response.ok) {
            alert(data.message || "Login failed");
            return;
        }

        // Authentication successful
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user));

        // Go to Dashboard
        navigate("/dashboard");

        console.log("Login successful");
        console.log("Token:", data.token);
       

    } catch (error) {
        console.error("Login error:", error);
    }
};

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4">

      <div className="w-full max-w-md">

        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-blue-600 text-white text-xl font-bold shadow-md">
            L
          </div>

          <h1 className="mt-3 text-2xl font-bold text-slate-900">
            Ledger
          </h1>
        </div>


        {/* Login Card */}
        <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-8">

          {/* Heading */}
          <div className="mb-7">
            <h2 className="text-2xl font-semibold text-slate-900">
              Welcome back
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Sign in to manage your finances.
            </p>
          </div>


          {/* Form */}
          <form onSubmit={handleLogin} className="space-y-5">

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Email address
              </label>

              <input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full h-12 px-4 rounded-lg border border-slate-300
                text-sm text-slate-900 outline-none
                placeholder:text-slate-400
                focus:border-blue-500 focus:ring-4 focus:ring-blue-100
                transition"
              />
            </div>


            {/* Password */}
            <div>
              <div className="flex items-center justify-between mb-2">

                <label className="text-sm font-medium text-slate-700">
                  Password
                </label>

                <Link
                  to="/forgot-password"
                  className="text-sm text-blue-600 hover:text-blue-700"
                >
                  Forgot password?
                </Link>

              </div>

              <div className="relative">

                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  className="w-full h-12 px-4 pr-12 rounded-lg border border-slate-300
                  text-sm text-slate-900 outline-none
                  placeholder:text-slate-400
                  focus:border-blue-500 focus:ring-4 focus:ring-blue-100
                  transition"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2
                  text-slate-400 hover:text-slate-600"
                >
                  {showPassword ? (
                    <EyeOff size={19} />
                  ) : (
                    <Eye size={19} />
                  )}
                </button>

              </div>
            </div>


            {/* Login Button */}
            <button
              type="submit"
              className="w-full h-12 rounded-lg
              bg-blue-600 text-white
              text-sm font-semibold
              hover:bg-blue-700
              active:scale-[0.99]
              transition"
            >
              Sign in
            </button>

          </form>


          {/* Divider */}
          <div className="flex items-center gap-3 my-7">
            <div className="flex-1 h-px bg-slate-200"></div>

            <span className="text-xs text-slate-400">
              OR
            </span>

            <div className="flex-1 h-px bg-slate-200"></div>
          </div>


          {/* Register */}
          <p className="text-center text-sm text-slate-500">
            Don't have an account?{" "}

            <Link
              to="/register"
              className="font-semibold text-blue-600 hover:text-blue-700"
            >
              Create an account
            </Link>
          </p>

        </div>


        {/* Footer */}
        <p className="text-center text-xs text-slate-400 mt-6">
          © 2026 Ledger. All rights reserved.
        </p>

      </div>

    </div>
  );
}

export default Login;