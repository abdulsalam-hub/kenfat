import {useState} from 'react'
import {auth} from "../config/firebase";
import { signInWithEmailAndPassword } from "firebase/auth";
import Loading from "./Loading";
import Toast from "../modal/Toast";
import {X, UserCheck} from "lucide-react";
const Login = ({setIsLoggedIn, setIsPortalModalOpen}) => {
  const [portalId, setPortalId] = useState("");
  const [portalPass, setPortalPass] = useState("");
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState(false);
  async function handleLogin(e) {
    e.preventDefault();
    setLoading(true);
    try {
      const respond = await signInWithEmailAndPassword(
        auth,
        portalId,
        portalPass
      );
      setPortalId("");
      setPortalPass("");
      setIsLoggedIn(true);
      console.log("the new user" + respond.user);
    } catch (error) {
      setErr(true);
      alert(error.message);
    } finally {
      setLoading(false);
      setIsLoggedIn(true);
    }
    setTimeout(() => {
      setErr(false);
      setLoading(false);
    }, 8000);
  }
  return (
    <div className="space-y-6 relative">
      {loading && <Loading />}
      <button
        onClick={() => setIsPortalModalOpen(false)}
        className="absolute top-1 cursor-pointer right-5 p-2 text-slate-400 hover:text-slate-800 rounded-full hover:bg-slate-100"
      >
        <X className="w-6 h-6" />
      </button>
      {err && (
        <Toast
          Message={`      ERORR
                          login failed for // No internet conection ,
                          // user not SignUp
                          // our end error  `}
          handleToast={() => setErr(false)}
        />
      )}
      <div className="text-center">
        <div className="w-12 h-12 bg-indigo-100 text-indigo-700 rounded-2xl flex items-center justify-center mx-auto mb-3 font-bold">
          <UserCheck className="w-6 h-6" />{" "}
        </div>
        <h3 className="text-2xl font-black text-slate-900">
          Kenfat Portal Login
        </h3>
        <p className="text-xs text-slate-500 mt-1">
          Access student applications, details & parents contact.       </p>
      </div>
      <div className=" w-full cursor-pointer transition bg-slate-100 p-1 rounded-xl">
        <button
          className={`w-full py-2 rounded-lg text-xs font-bold transition-all 
         
        bg-amber-800 text-indigo-100 shadow-sm 
          `}
        >
          Login
        </button>
      </div>
      <form
        onSubmit={handleLogin}
        autoComplete="true"
        autoFocus="true"
        autoCorrect="true"
        autoCapitalize="on"
        autoSave="true"
        className="space-y-4"
      >
        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
            Parent / Admin email
          </label>
          <input
            type="email"
            value={portalId}
            onChange={(e) => setPortalId(e.target.value)}
            required
            placeholder="enter your email"
            className="w-full p-3 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-indigo-600 focus:outline-none"
          />
        </div>
        <div>
          <label
            title="passKey should not be more than (6) char."
            className="block text-xs font-bold text-slate-700 uppercase mb-1"
          >
            Password
          </label>
          <input
            type="password"
            value={portalPass}
            onChange={(e) => setPortalPass(e.target.value)}
            required
            maxLength={10}
            placeholder="enter your password"
            className="w-full p-3 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-indigo-600 focus:outline-none"
          />
        </div>
        {err && (
          <div className="w-full text-center p-2 rounded-lg border border-amber-400 bg-amber-400/20">
            only Admin with autorised key can login here.
          </div>
        )}
        <button
          type="submit"
          className="w-full py-3.5 cursor-pointer bg-indigo-700 hover:bg-indigo-800 text-white font-extrabold rounded-xl text-sm transition-colors"
        >
          Login to Dashboard
        </button>
      </form>

      <div className="text-center text-xs text-slate-400">
        Kenfat credentials fill. Click Login to preview student applications.
      </div>
    </div>
  );
};

export default Login