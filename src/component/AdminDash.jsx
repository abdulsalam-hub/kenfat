import { useCallback, useEffect, useMemo, useState } from "react";
import { signOut } from "firebase/auth";
import { auth } from "../config/firebase";
import { changeAdmissionStatus, fetchAdmissionApplications, resetAdmissionTrackingCredentials } from "../lib/admissions";
import Loading from "./Loading";
import {
  ArrowLeft, BookOpen, CheckCircle2, Clock3, GraduationCap, LogOut,
  Mail, Phone, RefreshCw, Search, Users, XCircle, Copy, LayoutDashboard, KeyRound, Download,
} from "lucide-react";

const statusStyles = {
  pending: "bg-amber-50 text-amber-700 ring-amber-200",
  approved: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  rejected: "bg-rose-50 text-rose-700 ring-rose-200",
};

const valueOf = (item, ...keys) => {
  for (const key of keys) {
    if (item?.[key] !== undefined && item?.[key] !== null && item[key] !== "") return item[key];
  }
  return "";
};

const AdminDash = ({ setIsPortalModalOpen }) => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [updatingId, setUpdatingId] = useState("");
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [resettingId, setResettingId] = useState("");
  const [resetCredentials, setResetCredentials] = useState(null);

  const loadApplications = useCallback(async (quiet = false) => {
    if (quiet) setRefreshing(true);
    else setLoading(true);
    setError("");
    try {
      setApplications(await fetchAdmissionApplications());
    } catch (err) {
      console.error("Unable to load applications:", err);
      setError(err.message || "Unable to load applications. Please refresh and try again.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => { loadApplications(); }, [loadApplications]);

  const counts = useMemo(() => ({
    all: applications.length,
    pending: applications.filter((item) => item.status === "pending").length,
    approved: applications.filter((item) => item.status === "approved").length,
    rejected: applications.filter((item) => item.status === "rejected").length,
  }), [applications]);

  const filtered = useMemo(() => applications.filter((item) => {
    const student = valueOf(item, "studentName", "studentname");
    const parent = valueOf(item, "parentName", "parent name");
    const phone = valueOf(item, "parentPhone", "parent number");
    const email = valueOf(item, "parentEmail", "parent email");
    const id = valueOf(item, "applicationId", "application id") || item.id;
    const haystack = `${student} ${parent} ${phone} ${email} ${id}`.toLowerCase();
    return haystack.includes(search.trim().toLowerCase()) &&
      (status === "all" || item.status === status);
  }), [applications, search, status]);

  const updateStatus = async (applicationId, nextStatus) => {
    setUpdatingId(applicationId);
    setError("");
    setNotice("");
    try {
      await changeAdmissionStatus(applicationId, nextStatus);
      setNotice(`Application ${applicationId} updated to ${nextStatus}.`);
      await loadApplications(true);
    } catch (err) {
      console.error("Unable to update application:", err);
      setError(err.message || "Unable to update this application.");
    } finally {
      setUpdatingId("");
    }
  };

  const resetTracking = async (applicationId) => {
    if (!window.confirm("Reset this parent's tracking code? The old code will stop working. The application ID will remain unchanged.")) return;
    setResettingId(applicationId); setError(""); setNotice(""); setResetCredentials(null);
    try {
      const credentials = await resetAdmissionTrackingCredentials(applicationId);
      setResetCredentials(credentials);
      setNotice("New tracking details generated. Copy or download them and send them securely to the parent.");
      await loadApplications(true);
    } catch (err) {
      console.error("Unable to reset tracking details:", err);
      setError(err.message || "Unable to reset tracking details.");
    } finally { setResettingId(""); }
  };

  const copyNewCredentials = async () => {
    if (!resetCredentials) return;
    const content = `Kenfat Schools Admission Tracking Details\nApplication ID: ${resetCredentials.applicationId}\nPrivate Tracking Code: ${resetCredentials.trackingCode}\nKeep this code private. The previous tracking code is no longer valid.`;
    try { await navigator.clipboard.writeText(content); setNotice("New tracking details copied."); }
    catch { setError("Copy was blocked. You can still download the tracking details."); }
  };

  const downloadNewCredentials = () => {
    if (!resetCredentials) return;
    const content = `Kenfat Schools Admission Tracking Details\nApplication ID: ${resetCredentials.applicationId}\nPrivate Tracking Code: ${resetCredentials.trackingCode}\nKeep this code private. The previous tracking code is no longer valid.\n`;
    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url; link.download = `Kenfat-Tracking-${resetCredentials.applicationId}.txt`;
    link.click(); URL.revokeObjectURL(url);
  };

  const copyId = async (id) => {
    try {
      await navigator.clipboard.writeText(id);
      setNotice("Application ID copied.");
    } catch {
      setError("Copy was blocked by this browser. Select the application ID and copy it manually.");
    }
  };

  const email = auth.currentUser?.email || "Management account";
  const initials = email.slice(0, 2).toUpperCase();

  if (loading && applications.length === 0) return <div className="min-h-screen grid place-items-center bg-slate-50"><Loading /></div>;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <div className="flex min-h-screen">
        <aside className="hidden w-64 shrink-0 flex-col bg-slate-950 px-5 py-7 text-white lg:flex">
          <div className="flex items-center gap-3 px-2">
            <div className="grid size-11 place-items-center rounded-2xl bg-amber-400 text-slate-950"><GraduationCap size={25} /></div>
            <div><p className="font-black tracking-wide">KENFAT</p><p className="text-[10px] uppercase tracking-[0.22em] text-slate-400">Schools portal</p></div>
          </div>
          <div className="mt-12">
            <p className="px-3 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">Workspace</p>
            <div className="mt-3 flex items-center gap-3 rounded-xl bg-indigo-500/20 px-3 py-3 text-sm font-semibold text-white">
              <LayoutDashboard size={18} /> Admissions overview
            </div>
          </div>
          <div className="mt-auto rounded-2xl border border-white/10 bg-white/5 p-4">
            <div className="flex items-center gap-2 text-amber-300"><Users size={17} /><span className="text-xs font-bold">Management access</span></div>
            <p className="mt-2 text-xs leading-5 text-slate-400">This workspace is limited to authorised school management accounts.</p>
          </div>
        </aside>

        <main className="min-w-0 flex-1">
          <header className="sticky top-0 z-20 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-white/90 px-4 py-4 backdrop-blur md:px-8">
            <div className="flex items-center gap-3">
              <button onClick={() => setIsPortalModalOpen(false)} aria-label="Close dashboard" className="rounded-xl border border-slate-200 p-2 text-slate-600 hover:bg-slate-50"><ArrowLeft size={18} /></button>
              <div className="lg:hidden grid size-10 place-items-center rounded-xl bg-amber-100 text-amber-800"><GraduationCap size={22} /></div>
              <div><p className="text-xs font-semibold text-slate-500">KENFAT SCHOOLS</p><h1 className="text-lg font-black tracking-tight md:text-xl">Admissions dashboard</h1></div>
            </div>
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="hidden text-right sm:block"><p className="text-xs font-bold text-slate-800">{email}</p><p className="text-[10px] text-slate-500">Authorised manager</p></div>
              <div className="grid size-10 place-items-center rounded-full bg-indigo-100 text-xs font-black text-indigo-800">{initials}</div>
              <button onClick={() => signOut(auth)} className="flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50"><LogOut size={16} /><span className="hidden sm:inline">Sign out</span></button>
            </div>
          </header>

          <div className="mx-auto max-w-7xl space-y-7 px-4 py-6 md:px-8 md:py-8">
            <section className="overflow-hidden rounded-3xl bg-gradient-to-r from-slate-950 via-indigo-950 to-indigo-800 p-6 text-white shadow-lg md:p-8">
              <div className="flex flex-wrap items-end justify-between gap-5">
                <div className="max-w-2xl">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-300">School administration</p>
                  <h2 className="mt-2 text-2xl font-black tracking-tight md:text-3xl">Welcome back.</h2>
                  <p className="mt-2 text-sm leading-6 text-indigo-100">Review new applications, update admission decisions and keep parents informed from one place.</p>
                </div>
                <div className="rounded-2xl border border-white/15 bg-white/10 px-4 py-3">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-indigo-100">Total records</p>
                  <p className="mt-1 text-3xl font-black tabular-nums">{counts.all}</p>
                </div>
              </div>
            </section>

            <section className="grid grid-cols-2 gap-3 xl:grid-cols-4">
              {[
                { label: "All applications", count: counts.all, icon: <Users size={19} />, tone: "bg-indigo-50 text-indigo-700" },
                { label: "Awaiting review", count: counts.pending, icon: <Clock3 size={19} />, tone: "bg-amber-50 text-amber-700" },
                { label: "Approved", count: counts.approved, icon: <CheckCircle2 size={19} />, tone: "bg-emerald-50 text-emerald-700" },
                { label: "Not approved", count: counts.rejected, icon: <XCircle size={19} />, tone: "bg-rose-50 text-rose-700" },
              ].map((card) => (
                <div key={card.label} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm md:p-5">
                  <div className="flex items-center justify-between gap-2"><span className="text-xs font-semibold text-slate-500">{card.label}</span><span className={`grid size-9 place-items-center rounded-xl ${card.tone}`}>{card.icon}</span></div>
                  <p className="mt-3 text-3xl font-black tracking-tight tabular-nums">{card.count}</p>
                </div>
              ))}
            </section>

            <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
              <div className="border-b border-slate-100 p-4 md:p-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div><h3 className="text-lg font-black">Student applications</h3><p className="mt-1 text-xs text-slate-500">{filtered.length} matching {filtered.length === 1 ? "record" : "records"}</p></div>
                  <button onClick={() => loadApplications(true)} disabled={refreshing} className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 disabled:opacity-50"><RefreshCw size={15} className={refreshing ? "animate-spin" : ""} /> Refresh</button>
                </div>
                <div className="mt-5 flex flex-col gap-3 md:flex-row">
                  <div className="flex min-w-0 flex-1 items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 focus-within:border-indigo-400 focus-within:ring-2 focus-within:ring-indigo-100">
                    <Search size={17} className="shrink-0 text-slate-400" />
                    <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search student, parent, phone or application ID" className="w-full bg-transparent py-3 text-sm outline-none placeholder:text-slate-400" />
                  </div>
                  <div className="flex gap-1 overflow-x-auto rounded-xl bg-slate-100 p-1">
                    {["all", "pending", "approved", "rejected"].map((item) => (
                      <button key={item} onClick={() => setStatus(item)} className={`whitespace-nowrap rounded-lg px-3 py-2 text-xs font-bold capitalize transition ${status === item ? "bg-white text-indigo-800 shadow-sm" : "text-slate-500 hover:text-slate-800"}`}>{item}</button>
                    ))}
                  </div>
                </div>
              </div>

              {error && <div role="alert" className="mx-4 mt-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700 md:mx-6">{error}</div>}
              {resetCredentials && (
                <div className="mx-4 mt-4 rounded-2xl border border-indigo-200 bg-indigo-50 p-4 md:mx-6">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div><p className="text-sm font-extrabold text-indigo-950">New parent tracking details</p><p className="mt-1 text-xs text-indigo-800">The old private code is now invalid. Share these new details directly with the parent.</p></div>
                    <button onClick={() => setResetCredentials(null)} className="rounded-lg px-2 py-1 text-xs font-bold text-indigo-700 hover:bg-indigo-100">Dismiss</button>
                  </div>
                  <div className="mt-3 grid gap-2 sm:grid-cols-2">
                    <div className="rounded-xl bg-white p-3"><p className="text-[10px] font-bold uppercase tracking-wide text-slate-500">Application ID</p><p className="mt-1 break-all font-mono text-sm font-bold text-slate-900">{resetCredentials.applicationId}</p></div>
                    <div className="rounded-xl bg-white p-3"><p className="text-[10px] font-bold uppercase tracking-wide text-slate-500">New private tracking code</p><p className="mt-1 font-mono text-lg font-black tracking-wider text-slate-900">{resetCredentials.trackingCode}</p></div>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <button onClick={copyNewCredentials} className="inline-flex items-center gap-2 rounded-xl bg-indigo-700 px-4 py-2.5 text-xs font-bold text-white hover:bg-indigo-800"><Copy size={15}/> Copy details</button>
                    <button onClick={downloadNewCredentials} className="inline-flex items-center gap-2 rounded-xl border border-indigo-200 bg-white px-4 py-2.5 text-xs font-bold text-indigo-800 hover:bg-indigo-100"><Download size={15}/> Download receipt</button>
                  </div>
                </div>
              )}
              {notice && <div role="status" className="mx-4 mt-4 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800 md:mx-6">{notice}</div>}

              <div className="space-y-3 p-4 md:p-6">
                {filtered.length ? filtered.map((item) => {
                  const student = valueOf(item, "studentName", "studentname") || "Student name unavailable";
                  const parent = valueOf(item, "parentName", "parent name") || "—";
                  const phone = valueOf(item, "parentPhone", "parent number");
                  const address = valueOf(item, "address", "homeAddress", "parentAddress", "residentialAddress");
                  const parentEmail = valueOf(item, "parentEmail", "parent email");
                  const campus = valueOf(item, "appliedCampus", "schoolsection") || "—";
                  const appliedClass = valueOf(item, "appliedClass", "intendedclass") || "—";
                  const applicationId = valueOf(item, "applicationId", "application id") || item.id;
                  const currentStatus = item.status || "pending";
                  return (
                    <article key={item.id} className="rounded-2xl border border-slate-200 p-4 transition hover:border-indigo-200 hover:shadow-sm md:p-5">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div className="flex min-w-0 items-start gap-3">
                          <div className="grid size-11 shrink-0 place-items-center rounded-2xl bg-indigo-50 text-sm font-black uppercase text-indigo-800">{student.slice(0, 2)}</div>
                          <div className="min-w-0">
                            <h4 className="break-words font-extrabold text-slate-900">{student}</h4>
                            <p className="mt-1 text-xs text-slate-500">{campus} <span className="px-1">·</span> {appliedClass}</p>
                            <div className="mt-2 flex flex-wrap items-center gap-2 text-[11px] text-slate-500">
                              <span className="font-mono font-semibold text-slate-700">{applicationId}</span>
                              <button onClick={() => copyId(applicationId)} title="Copy application ID" className="rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-indigo-700"><Copy size={13} /></button>
                              <span>·</span>
                              <span>{item.createdAt ? new Date(item.createdAt).toLocaleDateString() : "Date unavailable"}</span>
                            </div>
                          </div>
                        </div>
                        <span className={`rounded-full px-3 py-1 text-[10px] font-extrabold uppercase tracking-wide ring-1 ${statusStyles[currentStatus] || statusStyles.pending}`}>{currentStatus}</span>
                      </div>
                      <div className="mt-4 grid gap-2 border-t border-slate-100 pt-4 text-xs text-slate-600 sm:grid-cols-2 xl:grid-cols-3">
                        <p className="flex items-center gap-2"><Users size={14} className="text-slate-400" /> Parent: <strong className="break-words text-slate-800">{parent}</strong></p>
                        {phone && <a href={`tel:${phone}`} className="flex items-center gap-2 hover:text-indigo-700"><Phone size={14} className="text-slate-400" /> {phone}</a>}
                        {address && <p className="flex items-start gap-2 sm:col-span-2 xl:col-span-3"><span className="shrink-0 text-slate-400">Address:</span><span className="break-words text-slate-700">{address}</span></p>}
                        {parentEmail && <a href={`mailto:${parentEmail}`} className="flex min-w-0 items-center gap-2 break-all hover:text-indigo-700"><Mail size={14} className="shrink-0 text-slate-400" /> {parentEmail}</a>}
                      </div>
                      <div className="mt-4 flex flex-wrap justify-end gap-2 border-t border-slate-100 pt-4">
                        {phone && <a href={`https://wa.me/${phone.replace(/\D/g, "")}`} target="_blank" rel="noreferrer" className="rounded-xl border border-slate-200 px-3 py-2 text-xs font-bold text-slate-600 hover:bg-slate-50">WhatsApp parent</a>}
                        <button disabled={resettingId === applicationId} onClick={() => resetTracking(applicationId)} className="inline-flex items-center gap-2 rounded-xl border border-indigo-200 bg-indigo-50 px-3 py-2 text-xs font-bold text-indigo-700 hover:bg-indigo-100 disabled:opacity-50"><KeyRound size={14}/>{resettingId === applicationId ? "Resetting…" : "Reset tracking details"}</button>
                        {currentStatus !== "pending" && <button disabled={updatingId === item.id} onClick={() => updateStatus(applicationId, "pending")} className="rounded-xl border border-slate-200 px-3 py-2 text-xs font-bold text-slate-600 hover:bg-slate-50 disabled:opacity-50">Set pending</button>}
                        {currentStatus !== "rejected" && <button disabled={updatingId === item.id} onClick={() => updateStatus(applicationId, "rejected")} className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-bold text-rose-700 hover:bg-rose-100 disabled:opacity-50">{updatingId === item.id ? "Saving…" : "Reject"}</button>}
                        {currentStatus !== "approved" && <button disabled={updatingId === item.id} onClick={() => updateStatus(applicationId, "approved")} className="rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-emerald-700 disabled:opacity-50">{updatingId === item.id ? "Saving…" : "Approve application"}</button>}
                      </div>
                    </article>
                  );
                }) : (
                  <div className="grid place-items-center px-4 py-14 text-center">
                    <div className="grid size-14 place-items-center rounded-2xl bg-slate-100 text-slate-400"><BookOpen size={25} /></div>
                    <h4 className="mt-4 font-bold text-slate-800">{applications.length ? "No matching applications" : "No applications received yet"}</h4>
                    <p className="mt-1 max-w-sm text-xs text-slate-500">{applications.length ? "Try another search term or status filter." : "New parent submissions will appear here automatically."}</p>
                  </div>
                )}
              </div>
            </section>
            <p className="pb-4 text-center text-[11px] text-slate-400">Kenfat Schools · Secure admissions workspace</p>
          </div>
        </main>
      </div>
    </div>
  );
};

export default AdminDash;
