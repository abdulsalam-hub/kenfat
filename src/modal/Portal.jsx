import { useEffect, useState } from "react";
import { auth } from "../config/firebase";
import {onAuthStateChanged} from "firebase/auth/web-extension";
import AdminDash from "../component/AdminDash";
import Login from "../component/Login";
const Portal = ({setIsPortalModalOpen}) => {
 // 'login' or 'dashboard'
   const [isLoggedIn, setIsLoggedIn] = useState(false);
 
  useEffect(() =>
  {
    const subscribe=()=>onAuthStateChanged(auth,(user) =>
    {
      if(user) {
        setIsLoggedIn(true);
       
      } else {
        setIsLoggedIn(false);
        
      }
    })
 

    return ()=> subscribe },[])
  return (
    <div className="fixed overflow-hidden inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4 ">
      <div className="bg-white rounded-3xl  p-6 md:p-8 shadow-2xl relative animate-in fade-in  duration-200">
        {!isLoggedIn ? (
          <Login
            setIsPortalModalOpen={setIsPortalModalOpen}
            setIsLoggedIn={() => setIsLoggedIn(true)}
          />
        ) : (
          <AdminDash setIsPortalModalOpen={setIsPortalModalOpen} />
        )}
      </div>
    </div>
  );}

export default Portal