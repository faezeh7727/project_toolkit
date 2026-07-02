/** @format */
import { QueueListIcon } from "@heroicons/react/24/outline";
export default function ShowProjectButton({ onShowProjects }) {
  return (
    <div className="min-w-screen flex justify-center mt-5 ">
      <div className=" flex flex-col gap-6 p-3 ">
        <h1 className="text-3xl font-bold text-secondary">لیست پروژه ها</h1>
        <button
          onClick={onShowProjects}
          className="flex bg-indigo-700 hover:bg-indigo-600 border text-white px-8 py-3 rounded-xl  transition"
        >
          <QueueListIcon className="w-5 h-5" />
          نشان دادن پروژه ها
        </button>
      </div>
    </div>
  );
}
