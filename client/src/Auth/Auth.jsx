import { useState } from "react";
import { Mail, Lock, User, Eye, EyeOff } from "lucide-react";
import verification from "/verification.svg";
import login from "/login.svg";
import { useNavigate } from "react-router-dom";
import { loginUser, registerUser } from "../common/service";

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (!isLogin && formData.password !== formData.confirmPassword) {
        alert("Passwords do not match");
        return;
      }

      if (isLogin) {
        const res = await loginUser({
          email: formData.email,
          password: formData.password,
        });

        console.log("Login Success:", res);

        // ✅ FIXED
        localStorage.setItem("user", JSON.stringify(res.user));
        localStorage.setItem("token", res.token);

        navigate("/dashboard");
      } else {
        const res = await registerUser(formData);

        console.log("Register Success:", res);

        // ❌ remove auto login
        // localStorage.setItem("token", res.token);

        // ✅ switch to login page
        setIsLogin(true);
        alert("Registration successful! Please login.");
      }
    } catch (error) {
      console.error(error.message);
      alert(error.message);
    }
  };
  return (
    <div className="min-h-screen flex items-center justify-center bg-indigo-100 px-4">
      <div className="flex flex-col md:flex-row items-center justify-center gap-8 w-full max-w-6xl">
        {/* LEFT IMAGE */}
        <div className="w-full md:w-1/3 translate-y-6 md:translate-y-48 md:translate-x-32">
          <img
            src={login}
            alt="left illustration"
            className="w-full max-w-xs mx-auto md:max-w-full"
          />
        </div>

        {/* FORM */}
        <div className="p-8 w-full max-w-md z-10">
          <h2 className="text-2xl font-bold mb-2">
            {isLogin ? "Welcome Back" : "Lets Start Learning"}
          </h2>

          <p className="text-indigo-500 mb-6 text-sm">
            {isLogin ? "Login to continue" : "Please sign up to continue"}
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin && (
              <div className="flex items-center border-b border-indigo-600 px-3 py-2">
                <User className="text-indigo-600 mr-2 " size={18} />
                <input
                  type="text"
                  name="username"
                  placeholder="Username"
                  value={formData.username}
                  onChange={handleChange}
                  className="w-full outline-none placeholder-indigo-400"
                  required
                />
              </div>
            )}

            {/* EMAIL */}
            <div className="flex items-center border-b border-indigo-600 px-3 py-2">
              <Mail className="text-indigo-600 mr-2" size={18} />
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                className="w-full outline-none placeholder-indigo-400"
                required
              />
            </div>

            {/* PASSWORD */}
            <div className="flex items-center border-b border-indigo-600 px-3 py-2">
              <Lock className="text-indigo-600 mr-2" size={18} />
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Your Password"
                value={formData.password}
                onChange={handleChange}
                className="w-full outline-none placeholder-indigo-400"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? (
                  <EyeOff
                    className="text-indigo-600 cursor-pointer"
                    size={18}
                  />
                ) : (
                  <Eye className="text-indigo-600 cursor-pointer" size={18} />
                )}
              </button>
            </div>

            {/* CONFIRM PASSWORD */}
            {!isLogin && (
              <div className="flex items-center border-b border-indigo-600 px-3 py-2">
                <Lock className="text-indigo-600 mr-2" size={18} />
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  name="confirmPassword"
                  placeholder="Confirm Password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  className="w-full outline-none placeholder-indigo-400"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                >
                  {showConfirmPassword ? (
                    <EyeOff
                      className="text-indigo-600 cursor-pointer"
                      size={18}
                    />
                  ) : (
                    <Eye className="text-indigo-600 cursor-pointer" size={18} />
                  )}
                </button>
              </div>
            )}

            <button
              type="submit"
              className="w-full bg-indigo-600 hover:bg-indigo-800 text-indigo-300 py-2 rounded-lg font-semibold transition"
            >
              {isLogin ? "Login" : "Sign Up"}
            </button>
          </form>

          <p className="text-center text-sm text-indigo-500 mt-4">
            {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
            <button
              onClick={() => setIsLogin(!isLogin)}
              className="text-indigo-500 font-medium"
            >
              {isLogin ? "Register" : "Login"}
            </button>
          </p>
        </div>

        {/* RIGHT IMAGE */}
        <div className="w-full md:w-1/3 -translate-y-6 md:-translate-y-48 md:-translate-x-32">
          <img
            src={verification}
            alt="right illustration"
            className="w-full max-w-xs mx-auto md:max-w-full"
          />
        </div>
      </div>
    </div>
  );
}
