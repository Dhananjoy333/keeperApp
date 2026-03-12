import { useState,useRef } from "react";
import profile from "../../assets/profile.png"
import DownloadButton from "../Components/Download_btn";
import axios from "axios"
import { useNavigate } from "react-router-dom";
import { Eye, EyeOff, Mail } from "lucide-react";
import "./login.css"
const Backend_URL = import.meta.env.VITE_API_URL;

export default function Login() {
  const [email,setEmail] = useState("")
  const [firstName,setFirstName] = useState("")
  const [lastName,setLastName] = useState("")
  const [profilePic,setProfilePic] = useState(null)
  const [password,setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false);
  const [registerStatus, setRegisterStatus] = useState("default");
  const navigate = useNavigate();
  const fileInputRef = useRef(null);
  const [preview, setPreview] = useState(null);

  const handleRegister = async()=>{
    try{
      if(!profilePic){
        alert("please upload a profile picture")
        return;
      }
      const formData = new FormData();
      formData.append("firstName", firstName);
      formData.append("lastName", lastName);
      formData.append("email", email);
      formData.append("password", password);
      formData.append("profilePic", profilePic);

      const res = await axios.post(`${Backend_URL}/register`,
        formData,
        { withCredentials: true },
        {
          headers : {
            "Content-Type" : "multipart/form-data",
          }
        }
      );
      console.log("Response from backend:", res.data);

      const status = res.data.status;

      if (status === "success") {
        // navigate to hero section
         navigate("/");
      } 
      else if (status === "email already exist") {
        setRegisterStatus("email already exist");
      }
      else {
        setRegisterStatus("error");
        console.log(" Unknown error:", message);
      }

    }catch (err){
      console.log("Registration failed : ",err)
    }
  }

  const handleProfile = () => {
    // This opens the user's file explorer
    fileInputRef.current.click();
  };

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    setPreview(URL.createObjectURL(file));
    setProfilePic(file)
  };


  return (
    <> 
    <div className="flex min-h-screen items-center justify-center bg-pink-100">
      {/* Main box with flicker animation */}
      <div
        className={`
          flex w-[1500px] rounded-2xl bg-white shadow-lg overflow-hidden transition-all duration-500 
          ${["email already exist", "error"].includes(registerStatus)
            ? "animate-flicker-red border-4 border-red-400"
            : ""}
          `}
      >   
        {/* left side */}
        <div className="flex-1 bg-pink-200 flex items-center justify-center overflow-hidden">
          {preview ? (
            <div className="w-100 h-100 rounded-full bg-white flex items-center justify-center shadow-lg">
              <img
                src={preview}
                alt="Profile preview"
                className="w-90 h-90 rounded-full object-cover"
              />
            </div>
          ):(
            <>
            <img src={profile} alt="Illustration" className=" w-full h-full object-cover" />
            <div>
              <input
                type="file"
                accept="image/*"
                ref={fileInputRef}
                onChange={handleFileChange}
                className="hidden"
              />
              <DownloadButton onClick={handleProfile}/>            
            </div>
            </>
          )}
          
        </div>
        {/* right side */}
        <div className="flex-1 p-10 flex flex-col justify-center z-10">
          <h2 className="text-center text-4xl font-bold mb-6">Sign up</h2>
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div className="flex flex-col">
              <label className="text-lg font-medium mb-1">First Name</label>
              <input
                type="text"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                placeholder="First name"
                className="w-full rounded border border-gray-300 p-2 focus:ring-2 focus:ring-pink-300 outline-none"
              />
            </div>
            <div className="flex flex-col">
              <label className="text-lg font-medium mb-1">Last Name</label>
              <input
                type="text"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                placeholder="Last name"
                className="w-full rounded border border-gray-300 p-2 focus:ring-2 focus:ring-pink-300 outline-none"
              />
            </div>
          </div>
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
            onClick={handleRegister}>
            Register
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
        </div>
    </div>
  </div>
    </>
  )
}
