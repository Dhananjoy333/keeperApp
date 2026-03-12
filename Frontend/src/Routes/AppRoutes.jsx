import {BrowserRouter as Router,Routes,Route} from "react-router-dom"
import Login from "../Pages/Authenticate/Login"
import Register from "../Pages/Authenticate/Register"
import Main from "../Pages/HeroSection/HeroSection"
import MyAccount from "../Pages/Accounts/MyAccount"
import React from 'react'

const AppRoutes = () => {
  return (
    <Routes>
        <Route path="/" element={<Main/>}></Route>
        <Route path="/Login" element={<Login/>}></Route>
        <Route path="/Register" element={<Register/>}></Route>
        <Route path="/My_account" element={<MyAccount/>}></Route>
    </Routes>
  )
}

export default AppRoutes