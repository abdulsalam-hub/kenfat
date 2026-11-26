//import {onAuthStateChanged, signOut} from "firebase/auth";
import {db} from "../config/firebase";
import {doc, getDoc} from "firebase/firestore";
import { useState} from "react";
import Loading from "./Loading";
import {AppWindowIcon, X} from "lucide-react";
const StuDash=({setTrack
  
}) => {
  const statusStyles = {
    pending: "bg-yellow-100 text-yellow-700",

    under_review: "bg-blue-100 text-blue-700",

    accepted: "bg-green-100 text-green-700",

    rejected: "bg-red-100 text-red-700"
  };
 // const [user,setUser]=useState({name:"user",id:"null"})
  const [key,setkey]=useState(null)
  const [application, setApplication] = useState(null);
  
  const [err,setErr]=useState(false)
  // async function handleLog()
  // {
  //   try {
  //     await signOut(auth)
  //   } catch (error) {
  //     alert(error.message)
  //   }
  //   finally {
  //     setIsLoggedIn()
  //   }
  // }
  const handleAppId=async () =>
  {

    if(!key) {
      setErr(false)
      return;
    };
 try {
  const userRef = doc(db, "students", key);

  const snapshot = await getDoc(userRef);
  setErr(true);
  if (snapshot.exists()) {
    setApplication({id: snapshot.id, ...snapshot.data()});
    console.log(snapshot.data());
  } else {
    console.log("User does not exist");
    return;
  }
 } catch (error) {
  alert(error)
 }finally{setErr(false)}
  
   
  }
 
  
  //  useEffect(() => {
  //    const subscribe = ()=>onAuthStateChanged(auth, (user) => {
  //      setUser(...user,{
  //        name: user.displayName,
  //        id: user.uid
  //      });
  //    });
  //    return ()=>subscribe();
  //  });
  return (
    <div className=" w-full h-screen z-50 inset-0 fixed grid place-items-center bg-slate-700 backdrop-blur-lg opacity-95">
      {err && <Loading />}
      <div className="flex justify-between items-center border-b border-slate-200 pb-4 w-full">
        <div className="flex justify-between  w-full px-3">
          <span className="text-[10px] font-bold px-2 py-3   bg-emerald-100 text-emerald-800 rounded-md uppercase">
            Active Session
          </span>

          <button onClick={()=>setTrack(false)} className="h-10 w-10 cursor-pointer hover:bg-gray-400 transition-colors rounded-full bg-slate-200 flex items-center justify-center ">
            <X className="font-bold size-[70%] " />
          </button>
        </div>
      </div>
      <div className="p-4 border-slate-400 border-2 rounded-xl opacity-100 h-auto bg-slate-800 w-full sm:w-xl py-4 ">
        <div className="bg-yellow-400/10 my-2 mx-auto backdrop-blur-3xl  px-2 py-1 rounded-full flex w-fit">
          <span className="font-bold font-sans text-xs text-center text-amber-500 ">
            OFFICIAL AUTHENTICATOR{" "}
          </span>
        </div>
        <div className="space-y-1 py-2">
          <h1 className="text-slate-100 sm:text-xl  font-serif font-bold text-center pt-3 self-baseline">
            KENFAT APPLICATION CHECKS
          </h1>
          <p className="text-slate-200 text-[10px] text-center font-semibold ">
            parent and student can easily verify their application status
          </p>
        </div>
        <form className=" my-2 pt-3 border-b-3 border-slate-300 rounded-xs">
          <div className=" h-auto grid md:grid-cols-2 grid-cols-1 gap-3 md:gap-x-3 ">
            <input
              type="text"
              placeholder="KNF-2024-49885"
              autoComplete="true"
              value={key}
              onChange={(e) => setkey(e.target.value)}
              required
              className=" focus-within:border-2 border-amber-400 text-slate-100 h-10 bg-slate-400/30 rounded-xl outline-0 px-2 "
            />
            <input
              type="text"
              className=" mb-2 h-10 font-semibold outline-yellow-300  text-slate-100 border-0 bg-slate-600 rounded-lg "
            />
          </div>
          <button
            type="submit"
            className="w-full py-2 my-3   bg-amber-500 rounded-xl text-yellow-300 font-semibold h-full px-3 cursor-pointer hover:bg-yellow-500"
            onClick={handleAppId}
          >
            Track
          </button>{" "}
        </form>
        {application ? (
          <div className="mt-8 border-b-2 rounded-2xl border  bg-white p-6 shadow">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Application Number</p>

                <p className="font-bold">{application.applicationId}</p>
              </div>

              <span
                className={`rounded-full px-4 py-2 text-sm font-bold ${
                  statusStyles[application.status]
                }`}
              >
                {application.status.replace("_", " ")}
              </span>
            </div>

            <div className="space-y-4">
              <div>
                <p className="text-sm text-gray-500">Student</p>

                <p className="font-semibold">{application.studentName}</p>
              </div>

              <div>
                <p className="text-sm text-gray-500">Class</p>

                <p className="font-semibold">{application.appliedClass}</p>
              </div>
            </div>
            <div
              className={`w-full py-3  text-slate-700 text-center rounded-lg m-2 ${statusStyles[application.status]}`}
            >
              {application.status}
            </div>
          </div>
        ) : (
          <div className="w-full capitalize text-2xl my-2 p-3 font-bold  grid place-items-center text-slate-100 ">
            <AppWindowIcon className="size-10 "/>
              <div>
                no data to show
        </div>
            </div>
        )}
      </div>

      {/* Dashboard Summary Mock */}
    </div>
  );
};

export default StuDash