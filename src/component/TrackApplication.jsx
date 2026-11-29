import { useState } from "react";
import {
  ArrowLeft,
  SearchCheck,
  ShieldCheck,
  Clock3,
  CheckCircle2,
  XCircle,
} from "lucide-react";
import { trackAdmissionApplication } from "../lib/admissions";

const TrackApplication = ({ setTrack }) => {
  const [applicationId, setApplicationId] = useState("");
  const [trackingCode, setTrackingCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);

  const handleTrack = async (event) => {
    event?.preventDefault();
    setLoading(true);
    setError("");
    setResult(null);
    try {
      setResult(await trackAdmissionApplication(applicationId, trackingCode));
    } catch (err) {
      setError(err.message || "We could not verify your tracking details.");
    } finally {
      setLoading(false);
    }
  };

  const statusIcon = result?.application?.status === "approved"
    ? <CheckCircle2 className="text-emerald-600" aria-hidden="true" />
    : result?.application?.status === "rejected"
      ? <XCircle className="text-rose-600" aria-hidden="true" />
      : <Clock3 className="text-amber-600" aria-hidden="true" />;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/70 p-4 backdrop-blur-sm">
      <section
        aria-labelledby="track-application-title"
        className="relative my-6 w-full max-w-xl rounded-3xl bg-white p-6 shadow-2xl md:p-8"
      >
        <button
          type="button"
          onClick={() => setTrack(false)}
          className="absolute right-5 top-5 rounded-full p-2 text-slate-500 hover:bg-slate-100"
          aria-label="Close application tracking"
        >
          <ArrowLeft aria-hidden="true" />
        </button>

        <div className="mb-6 pr-10">
          <div className="mb-3 grid size-12 place-items-center rounded-2xl bg-indigo-100 text-indigo-700">
            <SearchCheck aria-hidden="true" />
          </div>
          <h2 id="track-application-title" className="text-2xl font-black text-slate-900">
            Track Admission Application
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Enter the short application ID and private tracking code from your submission receipt. No login is required.
          </p>
        </div>

        <form onSubmit={handleTrack} className="space-y-4">
          <div>
            <label htmlFor="tracking-application-id" className="mb-1 block text-xs font-bold uppercase text-slate-700">
              Application ID
            </label>
            <input
              id="tracking-application-id"
              name="applicationId"
              autoComplete="off"
              required
              maxLength={30}
              value={applicationId}
              onChange={(event) => setApplicationId(event.target.value.toUpperCase())}
              placeholder="KNF-2026-53971284"
              className="w-full rounded-xl border border-slate-300 p-3 text-sm outline-none focus:ring-2 focus:ring-indigo-600"
            />
          </div>
          <div>
            <label htmlFor="tracking-private-code" className="mb-1 block text-xs font-bold uppercase text-slate-700">
              Private tracking code
            </label>
            <input
              id="tracking-private-code"
              name="trackingCode"
              autoComplete="off"
              required
              maxLength={64}
              value={trackingCode}
              onChange={(event) => setTrackingCode(event.target.value.replace(/\s/g, "").toLowerCase())}
              placeholder="8-character code (new) or old code"
              className="w-full rounded-xl border border-slate-300 p-3 text-sm font-mono outline-none focus:ring-2 focus:ring-indigo-600"
            />
            <p className="mt-1 text-[11px] text-slate-500">
              New codes are 8 characters. Older 64-character codes still work.
            </p>
          </div>

          {error && (
            <p role="alert" className="rounded-lg border border-rose-200 bg-rose-50 p-3 text-sm text-rose-700">
              {error}
            </p>
          )}

          <button
            disabled={loading}
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-700 py-3.5 font-bold text-white hover:bg-indigo-800 disabled:opacity-60"
          >
            <SearchCheck size={18} aria-hidden="true" />
            {loading ? "Checking…" : "Check application"}
          </button>
        </form>

        {result && (
          <div
            className="mt-6 space-y-4 border-t border-slate-200 pt-5"
            role="status"
            aria-live="polite"
            aria-atomic="true"
          >
            <div className="flex items-center gap-3">
              {statusIcon}
              <div>
                <p className="text-xs font-semibold uppercase text-slate-500">Application status</p>
                <p className="text-lg font-black capitalize text-slate-900">
                  {result.application.status}
                </p>
              </div>
            </div>

            <div className="rounded-xl bg-slate-50 p-4 text-sm">
              <p><span className="font-semibold">Student:</span> {result.application.studentName}</p>
              <p className="mt-1"><span className="font-semibold">Application ID:</span> {result.application.applicationId}</p>
              <p className="mt-1"><span className="font-semibold">Campus:</span> {result.application.appliedCampus}</p>
              <p className="mt-1"><span className="font-semibold">Class:</span> {result.application.appliedClass}</p>
              <p className="mt-1">
                <span className="font-semibold">Submitted:</span>{" "}
                {result.application.createdAt ? new Date(result.application.createdAt).toLocaleString() : "—"}
              </p>
            </div>

            <div>
              <h3 className="mb-2 flex items-center gap-2 font-bold text-slate-800">
                <ShieldCheck size={18} aria-hidden="true" /> School messages
              </h3>
              {result.messages.length ? result.messages.map((message) => (
                <article key={message.id} className="mb-2 rounded-xl border border-slate-200 p-3">
                  <h4 className="font-bold text-slate-900">{message.title}</h4>
                  <p className="mt-1 text-sm text-slate-700">{message.body}</p>
                  <p className="mt-2 text-[11px] text-slate-500">
                    {message.createdAt ? new Date(message.createdAt).toLocaleString() : ""}
                  </p>
                </article>
              )) : (
                <p className="text-sm text-slate-500">There are no new messages from the school yet.</p>
              )}
            </div>

            <button type="button" onClick={() => handleTrack()} className="text-sm font-semibold text-indigo-700 underline">
              Refresh status and messages
            </button>
          </div>
        )}

        <p className="mt-5 text-[11px] text-slate-500">
          Keep your private tracking code secret. Anyone with both details can view the limited application status.
        </p>
      </section>
    </div>
  );
};

export default TrackApplication;
