import { useEffect,useState } from "react";
import { signOut } from "firebase/auth";
import {collection, doc, getDocs, orderBy, query, updateDoc} from "firebase/firestore";
import {db,auth} from "../config/firebase"
import Loading from "./Loading";
import { ArrowLeftIcon,DatabaseZapIcon, LogOutIcon, Search} from "lucide-react";

const AdminDash = ({setIsPortalModalOpen}) => {
  const [applications, setApplications] = useState([]);
  let [appStat, setAppStat] = useState([]);
  const [loading, setLoading] = useState(false);

  const [search, setSearch] = useState("");

  const [status, setStatus] = useState("all");
  const stats = ["all", "pending", "approved", "rejected"];

  useEffect(() => {
    const loadApplications = async () => {
      try {
        const q = await query(
          collection(db, "applications"),
          orderBy("submittedAt", "desc")
        );

        const snapshot = await getDocs(q);

        const data = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data()
        }));

        setApplications(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    loadApplications();
  }, []);
  let pending = applications.filter((it) => {
    it.status === "pending";
  }).length;
  let approved = applications.filter((it) => {
    it.status === "approved";
  }).length;
  const rejected = applications.filter((it) => {
    it.status === "rejected";
  }).length;
  const filtered = applications.filter((application) => {
    const text =
      `${application.applicationId} ${application.studentName}  ${application.parentPhone}`.toLowerCase();

    const matchesSearch = text.includes(search.toLowerCase());

    const matchesStatus = status === "all" || application.status === status;

    return matchesSearch && matchesStatus;
  });
  function filterstat() {
    const rut = applications.filter((item) => {
      if (status === "all") {
        return item;
      } else {
        return item.status === status;
      }
    });
    setAppStat(rut);
  }
  const updateapp = async (appId, state) => {
    const updateRef = doc(db, "applications", appId);

    try {
      await updateDoc(updateRef, {
        status: state
      });
    } catch (error) {
      throw error("unable to updatte application now.");
    }
  };

  if (loading) {
    return <Loading />;
  }
  return (
    <div className="p-6 h-screen   lg:p-8 overflow-y-auto scroll-smooth bg-yellow-100/50 rounded-xl w-screen max-w-5xl">
      <div className="bg-slate-100 py-3 h-17 rounded flex  px-2 justify-between items-center">
        <div className="gap-y-2 ">
          <ArrowLeftIcon
            onClick={() => setIsPortalModalOpen(false)}
            className="size-8 cursor-pointer"
          />
          <h2 className="text-2xl font-sans font-bold">good to see you.</h2>
        </div>
        <button
          onClick={() => {
            signOut(auth);
          }}
          className="flex gap-x-3 borde cursor-pointer border-green-200 rounded font-bold  bg-emerald-600/5 hover:bg-emerald-50 px-3 py-2"
        >
          <LogOutIcon />
          LogOut
        </button>
      </div>
      <div className="my-8">
        <h1 className="text-2xl sm:text-3xl font-black text-amber-700">
          Kenfat School Applications
        </h1>

        <p className="text-gray-700">
          Manage school admission applications,Review,track and approve.
        </p>
      </div>
      <div className="grid grid-cols-2 mb-3 sm:grid-cols-4 my-2 gap-3">
        <div className="border rounded-xl border-slate-300 bg-slate-100 font-bold p-4 ">
          <h3 className="text-[15px] font-bold mb-3 font-sans ">
            Total Applications
          </h3>{" "}
          <p className="font-extrabold text-3xl ">0{applications.lenght}</p>
        </div>
        <div className="border rounded-xl border-slate-300 bg-slate-100 font-bold p-4">
          <h3 className="text-[15px] font-bold pb-4  font-sans ">
            Pending Application
          </h3>{" "}
          <p className="font-extrabold text-3xl ">{pending}</p>
        </div>
        <div className="border rounded-xl border-slate-300 bg-slate-100 font-bold p-4">
          <h3 className="text-[15px] font-bold pb-4  font-sans ">
            Approved Application
          </h3>{" "}
          <p className="font-extrabold text-3xl">{approved}</p>
        </div>
        <div className="border border-slate-300 rounded-xl bg-slate-100 font-bold p-4">
          <h3 className="text-[15px] font-bold pb-4  font-sans ">
            Rejected Application
          </h3>{" "}
          <p className="font-extrabold text-3xl py-2 ">{rejected}</p>
        </div>
      </div>
      <div className="mb-6 bg-slate-100 p-4 rounded-xs ">
        <div className="flex justify-between px-2 items-center sm:flex-row flex-col">
          <div className="space-y-1 py-4 font-bold ">
            <h4 className="text-3xl capitalize py-2 ">students applications</h4>
            <p>
              {applications.length}{" "}
              {applications.length <= 1 ? "record" : "records"} (new
              applications will automatically appear here.)
            </p>
          </div>{" "}
          <div className=" my-2 flex items-center  border border-black rounded-lg h-12  p-2 ">
            <Search className="size-5" />
            <input
              type="search"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setTimeout(() => setAppStat(filtered), 5000);
              }}
              placeholder="Search application, student or phone..."
              className=" border-none outline-0  text-slate-800 "
            />
          </div>
        </div>
        <div className="flex w-full mb-4 rounded items-center justify-between sm:justify-start gap-x-4 capitalize font-semibold  h-10 overflow-hidden">
          {stats.map((item) => {
            return (
              <button
                className={`p-3  capitalize bg-slate-100  border-green-900 w-25 cursor-pointer py-2 transition ${status === item && "font-bold text-green-900 border-b-3"}`}
                onClick={() => {
                  setStatus(item);
                  filterstat;
                }}
                key={item}
              >
                {item}
              </button>
            );
          })}
        </div>
        <div className="overflow-hidden pt-2 px-5 my-3  ">
          {appStat.length > 0 ? (
            appStat.map((item) => {
              <div
                key={item}
                className="p-2 my-3 bg-white rounded-lg border border-green-200"
              >
                <div className="flex w-full gap-3 py-2">
                  <div className="size-10 uppercase font-bold  bg-yellow-100 text-yrllow-600 rounded-lg grid place-items-center ">
                    {item.studentName.tostring().slice(0, 2)}
                  </div>
                  <div className="">
                    <div className="flex  items-center gap-x-5">
                      <h1 className="text-xl tracking-wide capitalize font-bold ">
                        {item.studentName}
                      </h1>
                      <span
                        className={`${item.status === "approved" ? " bg-green-400 text-green-800" : "bg-amber-400  text-amber-800"} bg-red-400 text-red-900 py-1.5 px-1 text-[10px] uppercase rounded-lg`}
                      >
                        {item.status}
                      </span>
                    </div>
                    <div className="text-xs font-semibold ">
                      <span>{item.gender} in </span>{" "}
                      <span>{item.appliedClass}</span>
                      <span>({item.appliedCampus})</span>
                    </div>
                    <div
                      className="flex sm:flex-row flex-col sm:gap-x-3  capitalize
                text-xs"
                    >
                      <span>applId: {item.applicationId}</span>
                      <span>parent: {item.parentName}</span>{" "}
                      <span> email:{item.parentEmail}</span>
                      <span>submitted:{item.createdAt}</span>{" "}
                    </div>
                  </div>
                </div>
                <div className="border-t w-full py-2 text-xs flex items-center justify-end gap-x-3 ">
                  {" "}
                  <button className="bg-indigo-800 underline-offset-0 text-blue-200 p-2 rounded-lg cursor-pointer">
                    <a href={`tel:${item.parentPhone}`} target="_self">
                      contact parent
                    </a>
                  </button>{" "}
                  {item.status === "pending" && (
                    <>
                      {" "}
                      <button
                        onClick={() => updateapp("KNF-3737-3737", "rejected")}
                        className="cursor-pointer border rounded border-red-900 p-2 w-20 bg-red-800 text-red-100 font-semibold "
                      >
                        Reject
                      </button>{" "}
                      <button
                        onClick={() => updateapp("KNF-3737-3737", "approved")}
                        className="bg-green-800 cursor-pointer text-white p-2 w-22 font-semibold rounded-sm"
                      >
                        approve
                      </button>
                    </>
                  )}
                </div>
              </div>;
            })
          ) : (
            <div className="grid place-items-center  border-t py-5 text-3xl font-bold">
              <DatabaseZapIcon />
              <h1>No Data to Show.</h1>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
export default AdminDash;