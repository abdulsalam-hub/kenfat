import React, {useState} from 'react'
import { X,FileText ,CheckCircle2,Bell, InfoIcon, Copy, Download} from "lucide-react";
import { submitAdmissionApplication } from "../lib/admissions";
import Loading from '../component/Loading'
const Aplication=React.memo(function Application({
  setIsApplyModalOpen,
  setToastMessage
})
{


  const date=new Date().getFullYear();
  const [loading,setLoading]=useState(false);
 

  const [applyStep,setApplyStep]=React.useState(1);
  const [applicantData, setApplicantData] = React.useState({
    studentName: "",
    dob: "",
    gender: "Male",
    appliedCampus: "Primary & Nursery",
    appliedClass: "basic 1",
    parentName: "",
    parentEmail: "",
    parentPhone: "",
    address: "",
  });
  const [error,setError]=useState(null)
 const [errorToast, setErrorToast] = useState(false);
 const [appId,setappId]=useState(null);
 const [trackingCode,setTrackingCode]=useState("");
  const [copied, setCopied] = useState(false);
 
  const copyReceipt = async () => {
    const receipt = `KENFAT SCHOOLS — ADMISSION TRACKING RECEIPT

Student: ${applicantData.studentName}
Application ID: ${appId}
Private Tracking Code: ${trackingCode}

Open https://kenfat.vercel.app and choose Track Application.
You need both details to check the application status.
Keep the tracking code private.`;

    const fallbackCopy = () => {
      const textArea = document.createElement("textarea");
      textArea.value = receipt;
      textArea.setAttribute("readonly", "");
      textArea.style.position = "fixed";
      textArea.style.opacity = "0";
      document.body.appendChild(textArea);
      textArea.select();
      const successful = document.execCommand("copy");
      textArea.remove();
      if (!successful) throw new Error("Clipboard access is unavailable.");
    };

    try {
      if (navigator.clipboard?.writeText && window.isSecureContext) {
        await navigator.clipboard.writeText(receipt);
      } else {
        fallbackCopy();
      }
      setCopied(true);
      setError(null);
    } catch {
      try {
        fallbackCopy();
        setCopied(true);
        setError(null);
      } catch {
        setError("Copy is unavailable in this browser. Please use the Download receipt button.");
      }
    }
  };

  const downloadReceipt = () => {
    const receipt = `KENFAT SCHOOLS — ADMISSION TRACKING RECEIPT

Student: ${applicantData.studentName}
Parent/Guardian: ${applicantData.parentName}
Application ID: ${appId}
Private Tracking Code: ${trackingCode}

Keep this receipt safe. You need both details to track your application.
Open https://kenfat.vercel.app and choose Track Application.
Do not share your private tracking code with anyone.`;
    const file = new Blob([receipt], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(file);
    const link = document.createElement("a");
    link.href = url;
    link.download = `Kenfat-Admission-${appId}.txt`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const handleApplication=async (e) =>
  { 
    e.preventDefault();
    setLoading(true)
    try {
     const response = await submitAdmissionApplication(applicantData);
     setappId(response.applicationId);
     setTrackingCode(response.trackingCode);
      // Keep the form open so parents can save the tracking details.
      setToastMessage(true);
  } catch(error) {
      console.log(error.code || error.message)
      setError(error.message || "Application could not be submitted. Please try again.");
      setErrorToast(true)
    } finally {
      setLoading(false)
    }

    setTimeout(() => setErrorToast(false), 8000);
  }

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <form className="bg-white rounded-3xl max-w-2xl w-full p-6 md:p-8 shadow-2xl relative my-8 animate-in fade-in zoom-in-95 duration-200">
        <button
          type="button"
          onClick={() => setIsApplyModalOpen(false)}
          className="absolute cursor-pointer md:top-5 top-1 right-0 md:right-5 p-2 text-slate-400 hover:text-slate-800 rounded-full hover:bg-slate-100"
        >
          <X className="w-6 h-6" />
        </button>
{loading && <Loading/>}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-yellow-100 text-amber-700 rounded-xl flex items-center justify-center font-bold">
            <FileText className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-xl font-extrabold text-slate-900">
              Kenfat Schools Admission Form
            </h3>
            <p className="text-xs text-slate-500">
              {date}/{date + 1} Academic Session Application
            </p>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="flex items-center gap-2 mb-6">
          <div
            className={`h-2 flex-1 rounded-full ${applyStep >= 1 ? "bg-indigo-600" : "bg-slate-200"}`}
          ></div>
          <div
            className={`h-2 flex-1 rounded-full ${applyStep >= 2 ? "bg-yellow-300" : "bg-slate-200"}`}
          ></div>
          <div
            className={`h-2 flex-1 rounded-full ${applyStep >= 3 ? "bg-amber-600" : "bg-slate-200"}`}
          ></div>
        </div>

        {applyStep === 1 && (
          <div className="space-y-4">
            <h4 className="font-extrabold text-sm text-slate-800 uppercase tracking-wider">
              Step 1: Student Information
            </h4>
            <div>
              {error != null && <ErrorBox error={error} />}
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                Student's Full Name
              </label>
              <input
                type="text"
                value={applicantData.studentName}
                onChange={(e) =>
                  setApplicantData({
                    ...applicantData,
                    studentName: e.target.value
                  })
                }
                placeholder="Surname First, Other Names"
                className="w-full p-3 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-indigo-600 focus:outline-none"
              />
              <div className="grid grid-cols-2 gap-4 mt-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    Date of Birth
                  </label>
                  <input
                    type="date"
                    value={applicantData.dob}
                    onChange={(e) =>
                      setApplicantData({
                        ...applicantData,
                        dob: e.target.value
                      })
                    }
                    className="w-full p-3 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-indigo-600 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    Gender
                  </label>
                  <select
                    value={applicantData.gender}
                    onChange={(e) =>
                      setApplicantData({
                        ...applicantData,
                        gender: e.target.value
                      })
                    }
                    className="w-full p-3 rounded-xl border border-slate-300 text-sm bg-white focus:ring-2 focus:ring-indigo-600 focus:outline-none"
                  >
                    <option>Male</option>
                    <option>Female</option>
                  </select>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  Applying To
                </label>
                <select
                  value={applicantData.appliedCampus}
                  onChange={(e) =>
                    setApplicantData({
                      ...applicantData,
                      appliedCampus: e.target.value
                    })
                  }
                  className="w-full p-3 rounded-xl border border-slate-300 text-sm bg-white focus:ring-2 focus:ring-indigo-600 focus:outline-none"
                >
                  <option>Primary & Nursery</option>
                  <option>Secondary College</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  Intended Class
                </label>
                <select
                  value={applicantData.appliedClass}
                  onChange={(e) =>
                    setApplicantData({
                      ...applicantData,
                      appliedClass: e.target.value
                    })
                  }
                  className="w-full cursor-pointer p-3 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-indigo-600 focus:outline-none"
                >
                  <optgroup label="Nusery">
                    <option value="Nursery 1">Nusery 1</option>
                    <option value="Nursery 2">Nursery 2</option>
                  </optgroup>
                  <optgroup label="primary">
                    <option value="basic 1">Basic 1</option>
                    <option value="basic 2">basic 2</option>
                    <option value="Basic 3">Basic 3</option>
                    <option value="basic 4">Basic 4</option>
                    <option value="Basic 5">Basic 5</option>
                  </optgroup>
                  <optgroup label="junior secondary school">
                    <option value="Jss 1">Jss 1</option>
                    <option value="Jss 2">Jss 2</option>
                    <option value="Jss 3">Jss 3</option>
                  </optgroup>
                  <optgroup label="senior secondary school">
                    <option value="Sss 1">Sss 1</option>
                    <option value="Sss 2">Sss 2</option>
                    <option value="Sss 3">Sss 3</option>
                  </optgroup>
                </select>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                if (!applicantData.studentName || !applicantData.appliedClass || !applicantData.dob) {
                  setError("Student name, date of birth or intended class is missing.");
                  return;
                }

                setError(null);

                setApplyStep(2);
              }}
              className="w-full py-3.5 cursor-pointer bg-indigo-700 text-white font-bold rounded-xl text-sm mt-4 hover:bg-indigo-800"
            >
              Next: Parent / Guardian Info &rarr;
            </button>
          </div>
        )}

        {applyStep === 2 && (
          <div className="space-y-4">
            <h4 className="font-extrabold text-sm text-slate-800 uppercase tracking-wider">
              Step 2: Parent / Guardian Details
            </h4>
            {error != null && <ErrorBox error={error} />}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                Parent / Guardian Name
              </label>
              <input
                type="text"
                value={applicantData.parentName}
                onChange={(e) =>
                  setApplicantData({
                    ...applicantData,
                    parentName: e.target.value
                  })
                }
                placeholder="Full Name"
                className="w-full p-3 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-indigo-600 focus:outline-none"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  value={applicantData.parentEmail}
                  onChange={(e) =>
                    setApplicantData({
                      ...applicantData,
                      parentEmail: e.target.value
                    })
                  }
                  placeholder="parent@example.com"
                  className="w-full p-3 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-yellow-300 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  Phone Number
                </label>
                <input
                  type="tel"
                  value={applicantData.parentPhone}
                  onChange={(e) =>
                    setApplicantData({
                      ...applicantData,
                      parentPhone: e.target.value
                    })
                  }
                  minLength={3}
                  maxLength={30}
                  placeholder="08012345678"
                  className="w-full p-3 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-yellow-300 focus:outline-none"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                Home Address
              </label>
              <textarea
                rows={2}
                value={applicantData.address}
                onChange={(e) =>
                  setApplicantData({
                    ...applicantData,
                    address: e.target.value
                  })
                }
                placeholder="Residential address"
                className="w-full p-3 resize-none overflow-y-auto rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-yellow-300 focus:outline-none"
              ></textarea>
            </div>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setApplyStep(1)}
                className="w-1/3 py-3.5 cursor-pointer bg-slate-100 text-slate-700 font-bold rounded-xl text-sm"
              >
                &larr; Back
              </button>
              <button
                type="button"
                onClick={() => {
                  if (!applicantData.parentName || !applicantData.parentEmail || !applicantData.parentPhone) {
                    setError("Parent name, email or phone number has not been filled.");
                    return;
                  }
                  setError(null);
                  setApplyStep(3);
                }}
                className="w-2/3 py-3.5 cursor-pointer bg-yellow-300 text-slate-700 hover:text-white font-bold rounded-xl text-sm hover:bg-indigo-800"
              >
                Next: Review & Submit &rarr;
              </button>
            </div>
          </div>
        )}

        {applyStep === 3 && (
          <div className="space-y-4">
            <h4 className="font-extrabold text-sm text-slate-800 uppercase tracking-wider">
              Step 3: Application Summary
            </h4>
            {error != null && <ErrorBox error={error} />}
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-xs space-y-2">
              <div className="flex justify-between">
                <span className="text-slate-500">Applicant:</span>{" "}
                <span className="font-bold">
                  {applicantData.studentName || "No name Provided"}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Applying For:</span>{" "}
                <span className="font-bold">
                  {applicantData.appliedCampus} ({applicantData.appliedClass})
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Parent:</span>{" "}
                <span className="font-bold">
                  {applicantData.parentName || "Unknown"}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Email :</span>{" "}
                <span className="font-bold text-emerald-700">
                  {applicantData.parentEmail}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Entrance Exam Date:</span>{" "}
                <span className="font-bold text-indigo-700">
                  once received (Batch A)
                </span>
              </div>
              <div title="Keep your tracking details safe" aria-live="polite" aria-atomic="true" className="w-full rounded-2xl border border-indigo-200 bg-indigo-50 p-4 text-left">
                <p className="text-xs font-extrabold uppercase tracking-wider text-indigo-900">Your tracking details</p>
                <div className="mt-3">
                  <p className="text-[11px] font-bold uppercase text-slate-500">Application ID</p>
                  <p className="mt-1 break-all rounded-lg border border-indigo-100 bg-white px-3 py-3 font-mono text-base font-black text-slate-900">{appId || "Generated after submission"}</p>
                </div>
                {trackingCode && (
                  <div className="mt-3">
                    <p className="text-[11px] font-bold uppercase text-slate-500">Private tracking code</p>
                    <p className="mt-1 rounded-lg border border-emerald-200 bg-white px-3 py-3 font-mono text-lg font-black tracking-[0.16em] text-emerald-800">{trackingCode}</p>
                    <p className="mt-2 text-[11px] leading-5 text-slate-600">Use both details to check your application. Keep the tracking code private.</p>
                    <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                      <button type="button" onClick={copyReceipt} className="flex items-center justify-center gap-2 rounded-xl bg-indigo-700 px-3 py-3 text-xs font-bold text-white hover:bg-indigo-800">
                        <Copy size={15} /> {copied ? "Copied receipt" : "Copy both details"}
                      </button>
                      <button type="button" onClick={downloadReceipt} className="flex items-center justify-center gap-2 rounded-xl border border-indigo-200 bg-white px-3 py-3 text-xs font-bold text-indigo-800 hover:bg-indigo-100">
                        <Download size={15} /> Download receipt
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
            <div className="p-3 bg-amber-50 rounded-xl border border-amber-200 text-xs text-amber-900">
              <p className="font-bold flex items-center gap-1.5">
                <Bell className="w-4 h-4 text-amber-600" /> Free Application
              </p>
              <p className="mt-1">
                After submission, keep your application ID and private tracking code. Use them to check your application status without logging in.
              </p>
            </div>
            <div className="flex gap-3">
              <button
                type="button"
                disabled={Boolean(appId)}
                onClick={() => setApplyStep(2)}
                className="w-1/3 py-3.5 bg-slate-100 text-slate-700 font-bold rounded-xl text-sm disabled:opacity-50"
              >
                &larr; Back
              </button>
              <button
                disabled={loading || Boolean(appId)}
                type="submit"
                onClick={handleApplication}
                className="w-2/3 cursor-pointer py-3.5 bg-emerald-600 text-white font-bold rounded-xl text-sm hover:bg-emerald-700 disabled:opacity-60 flex items-center justify-center gap-2"
              >
                <CheckCircle2 className="w-4 h-4" /> {appId ? "Application Submitted" : !loading ? "Submit Application" : "Submitting..."}
              </button>
            </div>
          </div>
        )}
      </form>
      {errorToast && <ErrorApllication />}
    </div>
  );
});
 
export default Aplication;

const ErrorBox=({error}) =>
{
  return (
    <>
      <div className=" border-b-red-500 w-full p-2 capitalize bg-orange-100 rounded-full my-2 flex items-center  text-amber-500 font-bold font-mono ">
        <InfoIcon className="text-amber-600 fill-amber-50 size-8" />
        <div>
          <p className="text-[0.7rem] font-bold text-center">{error}</p>
        </div>
      </div>
    </>
  );
};

const ErrorApllication=() =>
{
  return (
    <>
      <div className="absolute top-24 transition-transform duration-150 mx-auto max-w-full w-auto border-b border-b-red-500 z-50 p-2 capitalize bg-amber-50 rounded-xl my-2 flex items-center gap-x-3 text-orange-600 font-bold font-mono ">
        <InfoIcon className="text-amber-600 fill-amber-50 size-8" />
        <div>
          <p className="text-[0.5rem] font-bold text-center">Application not submitted successfully!</p>
          <span className="text-center uppercase mx-auto w-full flex justify-center">Please try again</span>
        </div>
      </div>
    </>
  );
}
