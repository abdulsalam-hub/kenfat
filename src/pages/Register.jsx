
import {useEffect,useState} from "react";

import Login from "../component/Login";
import {  UserCheck,X } from "lucide-react";
//import SignUp from "../component/SignUp";LogIn,
import { auth} from "../config/firebase";
import {onAuthStateChanged} from "firebase/auth/cordova";
const Register = ({setIsLoggedIn, setIsPortalModalOpen}) => {
  const [user, setUser] = useState("log");
 // const [log, setLog] = useState(null);

  useEffect(() => {
    const subscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
      //  setLog(currentUser);
        setUser("log");
      }
    });

    return () => subscribe();
  }, []);
  return (
    <div className=" space-y-5 relative">
      <button
        onClick={() => setIsPortalModalOpen(false)}
        className="absolute top-1 cursor-pointer right-5 p-2 text-slate-400 hover:text-slate-800 rounded-full hover:bg-slate-100"
      >
        <X className="w-6 h-6" />
      </button>
      <div className="text-center">
        <div className="w-12 h-12 bg-indigo-100 text-indigo-700 rounded-2xl flex items-center justify-center mx-auto mb-3 font-bold">
          <UserCheck className="w-6 h-6" />{" "}
          {/* {user === "sign" ? (
            <LogIn className="w-6 h-6" />
          ) : (
            <UserCheck className="w-6 h-6" />
          )} */}
        </div>
        <h3 className="text-2xl font-black text-slate-900">
          {/* {user === "sign" ? "Kenfat Registration" : " Kenfat Portal Login"} */}{" "}
          Kenfat Portal Login
        </h3>
        <p className="text-xs text-slate-500 mt-1">
          {/* {user === "sign"
            ? "Welcome to Kenfat ,your one-stop school."
            : " Access student results, attendance & fee receipts"} */}{" "}
          Access student applications, details & parents contact/
        </p>
      </div>

      <div className="flex cursor-pointer transition bg-slate-100 p-1 rounded-xl">
        {/* <button
          disabled={log !== null}
          onClick={() => setUser("sign")}
          className={`flex-1 py-2 cursor-pointer rounded-lg text-xs font-bold transition-all ${
            user === "sign"
              ? "bg-blue-900 text-indigo-100 shadow-sm"
              : "text-slate-600"
          }`}
        >
          SignUp
        </button> */}
        <button
          // onClick={() => setUser("log")}
          className={`flex-1 py-2 cursor-pointer rounded-lg text-xs font-bold transition-all ${
            user === "log"
              ? "bg-blue-900 text-indigo-100 shadow-sm"
              : "text-slate-600"
          }`}
        >
          Login
        </button>
      </div>
      <div>
        {/* user === "log" && */}
        {<Login setIsLoggedIn={setIsLoggedIn} />}
        {/* {user === "sign" && <SignUp />} */}
      </div>
    </div>
  );
};

export default Register