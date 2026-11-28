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
        setErr("Your login details are valid, but management permission has not been assigned to this account yet. The school project owner must authorise this email.");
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
    <div className="relative space-y-6">
      {loading && <Loading />}
      <button type="button" onClick={() => setIsPortalModalOpen(false)} aria-label="Close login" className="absolute right-0 top-0 rounded-full p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-800">
        <X className="h-6 w-6" />
      </button>
      {err && <Toast Message={err} handleToast={() => setErr("")} />}
      <div className="pt-2 text-center">
        <div className="mx-auto mb-3 grid size-14 place-items-center rounded-2xl bg-indigo-100 text-indigo-700"><UserCheck className="h-6 w-6" /></div>
        <h3 className="text-2xl font-black text-slate-900">Kenfat Management</h3>
        <p className="mt-1 text-xs text-slate-500">Secure access for authorised school staff.</p>
      </div>
      <div className="rounded-xl bg-slate-100 p-1"><div className="rounded-lg bg-indigo-800 py-2 text-center text-xs font-bold text-white">Management Portal</div></div>
      <form onSubmit={handleLogin} autoComplete="on" className="space-y-4">
        <div><label className="mb-1 block text-xs font-bold uppercase text-slate-700">Management email</label><input type="email" value={portalId} onChange={(event) => setPortalId(event.target.value)} required autoComplete="username" placeholder="name@school.com" className="w-full rounded-xl border border-slate-300 p-3 text-sm outline-none focus:ring-2 focus:ring-indigo-600" /></div>
        <div><label className="mb-1 block text-xs font-bold uppercase text-slate-700">Password</label><input type="password" value={portalPass} onChange={(event) => setPortalPass(event.target.value)} required autoComplete="current-password" placeholder="Enter your password" className="w-full rounded-xl border border-slate-300 p-3 text-sm outline-none focus:ring-2 focus:ring-indigo-600" /></div>
        <button type="submit" disabled={loading} className="w-full rounded-xl bg-indigo-700 py-3.5 text-sm font-extrabold text-white transition-colors hover:bg-indigo-800 disabled:opacity-60">{loading ? "Verifying…" : "Sign in to dashboard"}</button>
      </form>
      <p className="text-center text-[11px] leading-5 text-slate-400">Each management staff member must use their own account. Access is assigned securely by the project owner.</p>
    </div>
  );
};

export default Login;
