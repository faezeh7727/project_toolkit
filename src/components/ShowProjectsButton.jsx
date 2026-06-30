/** @format */

export default function ShowProjectButton({ onShowProjects }) {
  return (
    <div className="min-w-screen flex justify-center mt-5 ">
      <div className=" flex flex-col gap-6 p-3 ">
        <h1 className="text-3xl font-bold text-secondary">لیست پروژه ها</h1>
        <button
          onClick={onShowProjects}
          className="bg-indigo-700 hover:bg-indigo-600 border text-white px-8 py-3 rounded-xl  transition"
        >
          نشان دادن پروژه ها
        </button>
      </div>
    </div>
  );
}
