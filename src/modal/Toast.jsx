
import  { CheckCircle2, X } from "lucide-react"

const Toast = ({Message, handleToast}) => {
 

  return (
    <div className="fixed bottom-6  right-6 z-50 bg-slate-900   sm:max-w-sm border-b-4 border-green-700 text-white px-5 py-3  rounded-xl shadow-2xl flex items-center  justify-around gap-3 border  animate-bounce">
      <CheckCircle2 className=" text-emerald-400 size-6" />
      <span className="text-xs font-medium">{Message}</span>
      <X onClick={handleToast} className="cursor-pointer size-6" />{" "}
    </div>
  );
};

export default Toast