import { useEffect, useState } from "react";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "../config/firebase";
import AdminDash from "../component/AdminDash";
import Login from "../component/Login";
import Loading from "../component/Loading";

const Portal = ({ setIsPortalModalOpen }) => {
  const [isAdmin, setIsAdmin] = useState(false);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        setIsAdmin(false);
        setChecking(false);
        return;
      }
      try {
        const tokenResult = await user.getIdTokenResult(true);
        setIsAdmin(tokenResult.claims.admin === true);
        if (tokenResult.claims.admin !== true) await signOut(auth);
      } catch (error) {
        console.error("Unable to verify management access:", error);
        setIsAdmin(false);
        await signOut(auth);
      } finally {
        setChecking(false);
      }
    });
    return unsubscribe;
  }, []);

  return (
    <div className={`fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex ${isAdmin ? "items-stretch justify-stretch p-0" : "items-center justify-center p-4"}`}>
      <div className={isAdmin ? "min-h-screen w-full" : "relative w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl md:p-8"}>
        {checking ? (
          <div className="grid min-h-64 place-items-center"><Loading /></div>
        ) : isAdmin ? (
          <AdminDash setIsPortalModalOpen={setIsPortalModalOpen} />
        ) : (
          <Login
            setIsPortalModalOpen={setIsPortalModalOpen}
            setIsLoggedIn={() => setIsAdmin(true)}
          />
        )}
      </div>
    </div>
  );
};

export default Portal;
