

const Loading = () => {
  return (
    <div className="w-full h-full fixed inset-0 grid place-items-center ">
      <div className="h-20 w-20 rounded-full mx-auto bg-slate-50 border-4 border-slate-200 animate-spin border-t-blue-600 z-50"></div>
    </div>
  );
}

export default Loading