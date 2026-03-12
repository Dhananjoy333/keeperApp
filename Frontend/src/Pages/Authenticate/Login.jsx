import { useState } from "react";
import login_img from "../../assets/cute-login.png"
import wrong_password from "../../assets/cute-wrong_password.png"
import not_registered from "../../assets/cute-not_registered.png"
import axios from "axios"
import { useNavigate } from "react-router-dom";
import { Eye, EyeOff, Mail } from "lucide-react";
import "./login.css"
import { Link } from "react-router-dom";
const Backend_URL = import.meta.env.VITE_API_URL;

export default function Login() {
  const [email,setEmail] = useState("")
  const [password,setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false);
  const [loginStatus, setLoginStatus] = useState("default");
  const navigate = useNavigate()

  const handleLogin = async () => {
  try {
    const res = await axios.post(
      `${Backend_URL}/login`,
      { email, password },
      { withCredentials: true }
    );

    // only success reaches here
    navigate("/");

  } catch (err) {
    if (!err.response) {
      setLoginStatus("error");
      return;
    }

    const reason = err.response.data.reason;

    if (reason === "User not found") {
      setLoginStatus("email_not_registered");
    } else if (reason === "password wrong") {
      setLoginStatus("wrong_password");
    } else {
      setLoginStatus("error");
    }
  }
};



  return (
    <> 
    <div className="flex min-h-screen items-center justify-center bg-pink-100">
      {/* Main box with flicker animation */}
      <div
        className={`
          flex w-[1500px] rounded-2xl bg-white shadow-lg overflow-hidden transition-all duration-500 
          ${["email_not_registered", "wrong_password", "error"].includes(loginStatus)
            ? "animate-flicker-red border-4 border-red-400"
            : ""}
          `}
      >   
        {/* left side */}
        <div className="flex-1 bg-pink-200 flex items-center justify-center overflow-hidden">
          {loginStatus == "default" && (<img src={login_img} alt="Illustration" className="w-full h-full object-cover" />)}
          {loginStatus == "email_not_registered" && (<img src={not_registered} alt="Illustration" className="w-full h-full object-cover" />)}
          {loginStatus == "wrong_password" && (<img src={wrong_password} alt="Illustration" className="w-full h-full object-cover" />)}
        </div>
        {/* right side */}
        <div className="flex-1 p-10 flex flex-col justify-center z-10">
          <h2 className="text-center text-4xl font-bold mb-6">Login</h2>
          <label className="block text-lg font-medium">Email</label>
          <div className="relative mb-4">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full rounded border border-gray-300 p-2 pl-10 focus:ring-2 focus:ring-pink-300 outline-none"/>
          </div>
          <label className="block text-lg font-medium mb-1">Password</label>
            <div className="relative mb-4">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full rounded border border-gray-300 p-2 pl-10 focus:ring-2 focus:ring-pink-300 outline-none"
              />
              {showPassword ? (
                <Eye
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 cursor-pointer hover:text-pink-400 transition-colors"
                  size={20}
                  onClick={() => setShowPassword(false)}/>
                ) : (
                  <EyeOff
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 cursor-pointer hover:text-pink-400 transition-colors"
                    size={20}
                    onClick={() => setShowPassword(true)}
                  />
                )}
            </div>
          <a href="#" className="text-sm text-yellow-600 mb-6">
            Forgot Password?
          </a>
          <button 
            className="w-full bg-rose-400 text-white py-2 text-lg rounded mb-6 hover:cursor-pointer"
            onClick={handleLogin}>
            Log In
          </button>
          <div className="flex items-center mb-6">
            <hr className="flex-1 border-gray-300" />
            <span className="px-2 text-lg text-gray-500">Or Continue With</span>
            <hr className="flex-1 border-gray-300" />
          </div>
          <div className="flex justify-center gap-4 mb-6">
            <button className="p-2 border rounded-full">G</button>
            <button className="p-2 border rounded-full">F</button>
            <button className="p-2 border rounded-full"></button>
          </div>
          <p className="text-lg text-gray-600 text-center">
            Don't have an account?{" "}
            <Link to="/Register" className="text-blue-600 underline">
              Sign Up here
            </Link>
          </p>
        </div>
    </div>
  </div>
    </>
  )
}
