/** @format */

import { setStatusFilter,setSortBy } from "../features/projects/projectsSlice";
import { useSelector,useDispatch } from "react-redux";
export default function Header() {
  const { statusFilter, sortBy } = useSelector((state) => state.projects);

  const dispatch = useDispatch();

  return (
    <header className=" w-full flex flex-row justify-around items-center gap-4 p-4 ">
      {/* وضعیت */}
      <select
        value={statusFilter}
        onChange={(e) => dispatch(setStatusFilter(e.target.value))}
        className="bg-red-50 w-100 p-3 shadow-sm border-2 border-gray-300 rounded-xl text-gray-700 hover:border-indigo-700 focus:border-indigo-700 focus:outline-none transition-colors duration-300"
      >
        <option value="all">همه وضعیت‌ها</option>
        <option value="OPEN">باز</option>
        <option value="CLOSED">بسته</option>
      </select>

      {/* مرتب سازی */}
      <select
        value={sortBy}
        onChange={(e) => dispatch(setSortBy(e.target.value))}
        className="bg-red-50 w-100 p-3 shadow-sm border-2 border-gray-300 rounded-xl text-gray-700 hover:border-indigo-700 focus:border-indigo-700 focus:outline-none transition-colors duration-300"
      >
        <option value="newest">جدیدترین</option>
        <option value="oldest">قدیمی‌ترین</option>
      </select>
    </header>
  );
}
