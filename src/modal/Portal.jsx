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
        if (tokenResult.claims.admin === true) {
          setIsAdmin(true);
        } else {
          setIsAdmin(false);
          await signOut(auth);
        }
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
    <div className="fixed overflow-hidden inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl p-6 md:p-8 shadow-2xl relative">
        {checking ? (
          <Loading />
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
