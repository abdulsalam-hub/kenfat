import  {useState} from 'react'
import {auth,db} from "../config/firebase";
import { createUserWithEmailAndPassword } from "firebase/auth";
import {collection, addDoc} from "firebase/firestore";
import Loading from "./Loading";
import Toast from "../modal/Toast";

const SignUp=() =>
{
    const [sign,setSign]=useState({email:"",passWord:"",name:"",role:""})
   const [ loading,setLoading]=useState(false)
   const [err,setErr]=useState(false)
    const handleSignUp=async (email,password) =>
    {
        
       setLoading(true)
       try {
         const result=await createUserWithEmailAndPassword(auth,email,password);
const dot= await addDoc(collection(db, "users"), {
  name: sign.name,
  email: sign.email,
  password: sign.passWord,
  role: sign.role,
  createdAt: new Date()
});


         setSign({email: "",passWord: "",name: "",role: ""});
        
         
         console.log("the result is :"+result.user,dot.id)
       } catch(error) {
         setErr(true)
         alert(error)
         console.error(error.message)

       } finally {
         setLoading(false)
      }
      setTimeout(()=>setErr(false),8000)
  }

  // console.log(handleSignUp("abdulsalam@example.com", "StrongPassword123!"));
    return (
      <div className="space-y-6 relative">
        {loading && <Loading />}{" "}
        {err && <Toast Message="Unable to register you now ." handleToast ={()=>setErr(false)}/>}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSignUp(sign.email, sign.passWord);
          }}
          autoCapitalize="on"
          autoCorrect="true"
          autoComplete="true"
          autoFocus="true"
          className="space-y-4 relative"
        >
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
              name
            </label>
            <input
              type="text"
              value={sign.name}
              onChange={(e) => setSign({...sign, name: e.target.value})}
              required
              placeholder="enter your full name"
              className="w-full p-3 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-indigo-600 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
              Role
            </label>
            <select
              value={sign.role}
              onChange={(e) => setSign({...sign, role: e.target.value})}
              required
              className="w-full p-3 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-indigo-600 focus:outline-none"
            >
              <option value="parent/student">Parent</option>
              <option value="admin">Admin</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
              email
            </label>
            <input
              type="email"
              value={sign.email}
              onChange={(e) => setSign({...sign, email: e.target.value})}
              required
              placeholder="enter your personal email"
              className="w-full p-3 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-indigo-600 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
              Password
            </label>
            <input
              type="password"
              value={sign.passWord}
              onChange={(e) => setSign({...sign, passWord: e.target.value})}
              required
              placeholder="enter a full strong password"
              className="w-full p-3 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-indigo-600 focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full cursor-pointer py-3.5 bg-indigo-700 hover:bg-indigo-800 text-white font-extrabold rounded-xl text-sm transition-colors"
          >
            SignUp
          </button>
        </form>
        <div className="text-center text-xs text-slate-400">
          Kenfat credentials to-be-filled. Click SignUp to view school portal.
        </div>
      </div>
    );
}

export default SignUp