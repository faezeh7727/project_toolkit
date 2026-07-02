/** @format */
import { BookmarkIcon } from "@heroicons/react/24/solid";
import { QueueListIcon } from "@heroicons/react/24/outline";
import {
  setStatusFilter,
  setSortBy,
  setCategoryFilter,
  setShowBookmarks,
} from "../features/projects/projectsSlice";
import { useSelector, useDispatch } from "react-redux";

export default function Header() {
  const { projects, statusFilter, sortBy, categoryFilter, showBookmarks } =
    useSelector((state) => state.projects);
  //new set:با این متد مقادیر تکراری از دیتا خذف میشن
  //map:و بعد عنوان دسته بندی ها را برمیگرداند
  const categories = [
    "all",
    ...new Set(projects.map((project) => project.category.title)),
  ];

  const dispatch = useDispatch();

  return (
    <header className=" w-full flex flex-col md:flex-row justify-around items-center gap-4 p-4 ">
      {/**bookmarks */}
      {showBookmarks ?
        <button
          onClick={() => dispatch(setShowBookmarks(false))}
          className="flex bg-indigo-700 text-blue-50 px-4 py-3 rounded-xl"
        >
          <QueueListIcon className="w-5 h-5" />
          نمایش همه پروژه‌ها
        </button>
      : <button
          onClick={() => dispatch(setShowBookmarks(true))}
          className="flex  bg-indigo-700 text-blue-50 px-4 py-3 rounded-xl"
        >
          <BookmarkIcon className="w-5 h-5" />
          بوکمارک‌ها
        </button>
      }

      {/* status */}
      <select
        value={statusFilter}
        onChange={(e) => dispatch(setStatusFilter(e.target.value))}
        className="w-full md:flex-1 bg-red-50 p-3 shadow-sm border-2 border-gray-300 rounded-xl  text-gray-700  focus:border-indigo-300 focus:outline-none transition-colors duration-300"
      >
        <option value="all">همه وضعیت‌ها</option>
        <option value="OPEN">باز</option>
        <option value="CLOSED">بسته</option>
      </select>

      {/* sort */}
      <select
        value={sortBy}
        onChange={(e) => dispatch(setSortBy(e.target.value))}
        className="w-full md:flex-1 bg-red-50 p-3 shadow-sm border-2 border-gray-300 rounded-xl text-gray-700  focus:border-indigo-300 focus:outline-none transition-colors duration-300"
      >
        <option value="newest">جدیدترین</option>
        <option value="oldest">قدیمی‌ترین</option>
      </select>

      {/* categoryFilter */}
      <select
        value={categoryFilter}
        onChange={(e) => dispatch(setCategoryFilter(e.target.value))}
        className="w-full md:flex-1 bg-red-50 p-3 shadow-sm border-2 border-gray-300 rounded-xl text-gray-700  focus:border-indigo-300 focus:outline-none transition-colors duration-300"
      >
        <option value="all">دسته بندی ها</option>
        {categories
          .filter((category) => category !== "all")
          .map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
      </select>
    </header>
  );
}
