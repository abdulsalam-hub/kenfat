import {AlertTriangleIcon} from "lucide-react"

const NotFound = () => {
  return (
      <div className="flex items-center justify-center  flex-col gap-y-5 ">
          <AlertTriangleIcon className="text-amber-400 fill-amber-200 size-20 " />
          <h1 className="text-5xl font-bold font-sans py-3 text-slate-800">404</h1>
 <h2 className="text-4xl capitalize ">page not found !</h2>
    </div>
  )
}

export default NotFound