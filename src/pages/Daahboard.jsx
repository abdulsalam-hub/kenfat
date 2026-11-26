import {useEffect, useRef, useState} from "react";
import AdminDash from "../component/AdminDash";
import Studash from "../component/StuDash"
import {onAuthStateChanged} from "firebase/auth";
import {auth,db} from "../config/firebase";

import {doc, getDoc} from "firebase/firestore";
const Daahboard=() =>
{
  let userRef=useRef(null)
  const [admin,setAdmin]=useState("parent")
  useEffect(() =>
  {
    const subscribe=onAuthStateChanged(auth,(currentUser) =>
    {
      userRef.current=currentUser.email;
    })

    async function fetchdata()
    {
      const usersRef=doc(db,"users",userRef.current);

      const snapshot=await getDoc(usersRef);

      if(snapshot.exists()) {

        let d=snapshot.data()
       setAdmin(d)
      } else {
        console.log("User does not exist");
      }
    }
          fetchdata();
      return () => subscribe();

  },[])

  return (
    <div>
      {admin.role !== "admin" ? <AdminDash /> : <Studash name={admin} />}
    </div>
  );
}
export default Daahboard