import { useState } from "react";
import { auth } from "../config/firebase";
import { signInWithEmailAndPassword, signOut } from "firebase/auth";
import Loading from "./Loading";
import Toast from "../modal/Toast";
import { X, UserCheck } from "lucide-react";

const Login = ({ setIsLoggedIn, setIsPortalModalOpen }) => {
  const [portalId, setPortalId] = useState("");
  const [portalPass, setPortalPass] = useState("");
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  async function handleLogin(event) {
    event.preventDefault();
    setLoading(true);
    setErr("");
    try {
      const credential = await signInWithEmailAndPassword(auth, portalId.trim(), portalPass);
      const tokenResult = await credential.user.getIdTokenResult(true);
      if (tokenResult.claims.admin !== true) {
        await signOut(auth);
        setErr("This account is not authorised for the management portal.");
        return;
      }
      setPortalId("");
      setPortalPass("");
      setIsLoggedIn(true);
    } catch (error) {
      setErr(error.message || "Login failed. Check your email and password.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-6 relative">
      {loading && <Loading />}
      <button type="button" onClick={() => setIsPortalModalOpen(false)} className="absolute top-1 cursor-pointer right-5 p-2 text-slate-400 hover:text-slate-800 rounded-full hover:bg-slate-100">
        <X className="w-6 h-6" />
      </button>
      {err && <Toast Message={err} handleToast={() => setErr("")} />}
      <div className="text-center">
        <div className="w-12 h-12 bg-indigo-100 text-indigo-700 rounded-2xl flex items-center justify-center mx-auto mb-3 font-bold"><UserCheck className="w-6 h-6" /></div>
        <h3 className="text-2xl font-black text-slate-900">Kenfat Management Login</h3>
        <p className="text-xs text-slate-500 mt-1">Authorised management staff only.</p>
      </div>
      <div className="w-full bg-slate-100 p-1 rounded-xl">
        <div className="w-full py-2 rounded-lg text-xs font-bold text-center bg-amber-800 text-indigo-100 shadow-sm">Management Portal</div>
      </div>
      <form onSubmit={handleLogin} autoComplete="on" className="space-y-4">
        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Management email</label>
          <input type="email" value={portalId} onChange={(event) => setPortalId(event.target.value)} required autoComplete="username" placeholder="enter your email" className="w-full p-3 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-indigo-600 focus:outline-none" />
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Password</label>
          <input type="password" value={portalPass} onChange={(event) => setPortalPass(event.target.value)} required autoComplete="current-password" placeholder="enter your password" className="w-full p-3 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-indigo-600 focus:outline-none" />
        </div>
        <button type="submit" disabled={loading} className="w-full py-3.5 cursor-pointer bg-indigo-700 hover:bg-indigo-800 disabled:opacity-60 text-white font-extrabold rounded-xl text-sm transition-colors">
          {loading ? "Verifying..." : "Login to Management Dashboard"}
        </button>
      </form>
      <div className="text-center text-xs text-slate-400">Only accounts with a securely assigned Firebase admin claim can enter.</div>
    </div>
  );
};

export default Login;
