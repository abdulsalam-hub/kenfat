import { useCallback, useEffect, useMemo, useState } from "react";
import { signOut } from "firebase/auth";
import { httpsCallable } from "firebase/functions";
import { auth, functions } from "../config/firebase";
import Loading from "./Loading";
import { ArrowLeftIcon, DatabaseZapIcon, LogOutIcon, Search, RefreshCw } from "lucide-react";

const AdminDash = ({ setIsPortalModalOpen }) => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState("");
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [error, setError] = useState("");

  const loadApplications = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const listApplications = httpsCallable(functions, "listApplications");
      const response = await listApplications();
      setApplications(response.data.applications || []);
    } catch (err) {
      console.error("Unable to load applications:", err);
      setError(err.message || "Unable to load applications. Please refresh and try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadApplications();
  }, [loadApplications]);

  const counts = useMemo(() => ({
    all: applications.length,
    pending: applications.filter((item) => item.status === "pending").length,
    approved: applications.filter((item) => item.status === "approved").length,
    rejected: applications.filter((item) => item.status === "rejected").length,
  }), [applications]);

  const filtered = useMemo(() => applications.filter((application) => {
    const searchable = `${application.applicationId || application.id} ${application.studentName} ${application.parentPhone || ""}`.toLowerCase();
    const matchesSearch = searchable.includes(search.toLowerCase());
    return matchesSearch && (status === "all" || application.status === status);
  }), [applications, search, status]);

  const updateStatus = async (applicationId, nextStatus) => {
    setUpdatingId(applicationId);
    setError("");
    try {
      const updateApplicationStatus = httpsCallable(functions, "updateApplicationStatus");
      await updateApplicationStatus({ applicationId, status: nextStatus });
      await loadApplications();
    } catch (err) {
      console.error("Unable to update application:", err);
      setError(err.message || "Unable to update this application.");
    } finally {
      setUpdatingId("");
    }
  };

  if (loading && applications.length === 0) return <Loading />;

  return (
    <div className="p-6 h-screen lg:p-8 overflow-y-auto scroll-smooth bg-yellow-100/50 rounded-xl w-screen max-w-5xl">
      <div className="bg-slate-100 py-3 rounded flex px-2 justify-between items-center">
        <div className="gap-y-2">
          <ArrowLeftIcon onClick={() => setIsPortalModalOpen(false)} className="size-8 cursor-pointer" />
          <h2 className="text-2xl font-sans font-bold">Good to see you.</h2>
        </div>
        <button onClick={() => signOut(auth)} className="flex gap-x-3 cursor-pointer rounded font-bold bg-emerald-600/5 hover:bg-emerald-50 px-3 py-2">
          <LogOutIcon /> Log out
        </button>
      </div>

      <div className="my-8">
        <h1 className="text-2xl sm:text-3xl font-black text-amber-700">Kenfat School Applications</h1>
        <p className="text-gray-700">Manage school admission applications, review, track and approve.</p>
      </div>

      <div className="grid grid-cols-2 mb-3 sm:grid-cols-4 my-2 gap-3">
        {[
          ["Total Applications", counts.all],
          ["Pending Applications", counts.pending],
          ["Approved Applications", counts.approved],
          ["Rejected Applications", counts.rejected],
        ].map(([label, count]) => (
          <div key={label} className="border rounded-xl border-slate-300 bg-slate-100 font-bold p-4">
            <h3 className="text-sm font-bold mb-3">{label}</h3>
            <p className="font-extrabold text-3xl">{count}</p>
          </div>
        ))}
      </div>

      <div className="mb-6 bg-slate-100 p-4 rounded">
        <div className="flex justify-between px-2 items-center sm:flex-row flex-col">
          <div className="space-y-1 py-4 font-bold">
            <h4 className="text-2xl sm:text-3xl capitalize py-2">Students applications</h4>
            <p>{applications.length} {applications.length === 1 ? "record" : "records"}</p>
          </div>
          <div className="my-2 flex items-center border border-black rounded-lg h-12 p-2">
            <Search className="size-5" />
            <input type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search application, student or phone..." className="border-none outline-0 text-slate-800 bg-transparent" />
          </div>
          <button onClick={loadApplications} className="p-2 rounded-lg border bg-white" aria-label="Refresh applications"><RefreshCw size={18} /></button>
        </div>

        <div className="flex w-full mb-4 rounded items-center justify-between sm:justify-start gap-x-2 sm:gap-x-4 capitalize font-semibold min-h-10 overflow-x-auto">
          {["all", "pending", "approved", "rejected"].map((item) => (
            <button key={item} onClick={() => setStatus(item)} className={`px-3 py-2 capitalize border-b-2 transition ${status === item ? "font-bold text-green-900 border-green-900" : "border-transparent"}`}>
              {item}
            </button>
          ))}
        </div>

        {error && <div role="alert" className="my-3 rounded-lg border border-red-300 bg-red-50 p-3 text-sm text-red-800">{error}</div>}

        <div className="pt-2 my-3">
          {filtered.length > 0 ? filtered.map((item) => (
            <div key={item.id} className="p-3 my-3 bg-white rounded-lg border border-green-200">
              <div className="flex w-full gap-3 py-2">
                <div className="size-10 shrink-0 uppercase font-bold bg-yellow-100 text-amber-700 rounded-lg grid place-items-center">
                  {(item.studentName || "ST").slice(0, 2)}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="text-lg tracking-wide capitalize font-bold">{item.studentName}</h3>
                    <span className={`py-1.5 px-2 text-[10px] uppercase rounded-lg ${item.status === "approved" ? "bg-green-100 text-green-800" : item.status === "rejected" ? "bg-red-100 text-red-800" : "bg-amber-100 text-amber-800"}`}>{item.status}</span>
                  </div>
                  <div className="text-xs font-semibold">
                    <span>{item.gender} in </span><span>{item.appliedClass}</span><span> ({item.appliedCampus})</span>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:flex-wrap sm:gap-x-3 capitalize text-xs mt-2 break-words">
                    <span>Application ID: {item.applicationId}</span>
                    <span>Parent: {item.parentName}</span>
                    <span>Email: {item.parentEmail}</span>
                    <span>Phone: {item.parentPhone}</span>
                    <span>Submitted: {item.createdAt ? new Date(item.createdAt).toLocaleString() : "—"}</span>
                  </div>
                </div>
              </div>
              <div className="border-t w-full py-2 text-xs flex flex-wrap items-center justify-end gap-3">
                <a href={`tel:${item.parentPhone}`} className="bg-indigo-800 text-blue-100 p-2 rounded-lg">Contact parent</a>
                {item.status !== "approved" && (
                  <button disabled={updatingId === item.id} onClick={() => updateStatus(item.id, "approved")} className="bg-green-800 disabled:opacity-50 text-white p-2 font-semibold rounded-sm">
                    {updatingId === item.id ? "Updating..." : "Approve"}
                  </button>
                )}
                {item.status !== "rejected" && (
                  <button disabled={updatingId === item.id} onClick={() => updateStatus(item.id, "rejected")} className="border border-red-900 p-2 bg-red-800 disabled:opacity-50 text-red-100 font-semibold rounded">
                    {updatingId === item.id ? "Updating..." : "Reject"}
                  </button>
                )}
                {item.status !== "pending" && (
                  <button disabled={updatingId === item.id} onClick={() => updateStatus(item.id, "pending")} className="border p-2 bg-slate-100 disabled:opacity-50 text-slate-700 font-semibold rounded">
                    Set pending
                  </button>
                )}
              </div>
            </div>
          )) : (
            <div className="grid place-items-center border-t py-8 text-xl font-bold text-slate-600">
              <DatabaseZapIcon className="mb-2" />
              <h2>{applications.length ? "No matching applications." : "No applications have been submitted yet."}</h2>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDash;
