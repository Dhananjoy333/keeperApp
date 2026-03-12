import { useEffect, useState } from "react";
import profile from "../../assets/one.png"
import axios from "axios"
const Backend_URL = import.meta.env.VITE_API_URL;

const MyAccount = () => {
    const [user,setUser] = useState("")

    useEffect(()=>{
        axios.get(`${Backend_URL}/user`,{withCredentials: true})
        .then(res => {
            setUser(res.data.user)
        }).catch(() => {
            setUser(null)
        })
    },[])
    
  return (
    <> 
    <div className="flex min-h-screen items-center justify-center bg-pink-100">
        {/* Main box*/}
        <div className="w-[1500px] rounded-2xl bg-white shadow-lg"> 
            <h2 className="text-center text-4xl font-bold mb-6 pt-8">My Account</h2>
            <div className='flex'> 
                {/* left side */}
                <div className="flex-1 flex items-center justify-center overflow-hidden">
                    <img src = {`http://localhost:3000${user.profile}`} alt="Illustration" className="w-full h-full rounded-full p-20 object-cover"/>
                </div>
                {/* right side */}
                <div className="flex-1 p-10 flex flex-col justify-center z-10">
                    <div className="grid grid-cols-2 gap-4 mb-4">
                        <div className="flex flex-col">
                            <label className="text-2xl font-medium mb-1">First Name</label>
                            <h1>{user.first_name}</h1>
                            <a href="#" className="text-sm text-yellow-600 mb-6">update first name</a>
                        </div>
                        <div className="flex flex-col">
                            <label className="text-2xl font-medium mb-1">Last Name</label>
                            <h1>{user.last_name}</h1>
                            <a href="#" className="text-sm text-yellow-600 mb-6">update last name</a>
                        </div>
                    </div>
                    <label className="block text-2xl font-medium">Email</label>
                    <div className="relative mb-4">
                        <h1>{user.email}</h1>
                        <a href="#" className="text-sm text-yellow-600 mb-6">update email name</a>
                    </div>
                    <label className="block text-2xl font-medium mb-1">Password</label>
                        <div className="relative mb-4">
                            <h1>XXXX</h1>
                        </div>
                    <a href="#" className="text-sm text-yellow-600 mb-6">
                        Forgot Password?
                    </a>
                </div>
            </div> 
        </div>
    </div>
    </>
  )
}

export default MyAccount