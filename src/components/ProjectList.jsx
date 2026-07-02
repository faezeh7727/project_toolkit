/** @format */

import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { GetProjects } from "../features/projects/projectsSlice";
import ProjectItem from "./ProjectItems";
export default function ProjectList() {
  const {
    loading,
    error,
    projects,
    bookmarks,
    statusFilter,
    sortBy,
    categoryFilter,
    showBookmarks,
  } = useSelector((state) => state.projects);

  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(GetProjects());
  }, []);

  let filteredProjects = [...projects];

  // فیلتر وضعیت
  if (statusFilter !== "all") {
    filteredProjects = filteredProjects.filter(
      (project) => project.status === statusFilter,
    );
  }

  // sort
  filteredProjects.sort((a, b) => {
    if (sortBy === "newest") {
      return new Date(b.createdAt) - new Date(a.createdAt);
    }

    return new Date(a.createdAt) - new Date(b.createdAt);
  });

  //categoryFilter

  if (categoryFilter !== "all") {
    filteredProjects = filteredProjects.filter(
      (project) => project.category.title === categoryFilter,
    );
  }

  //show bookmarks

  if (showBookmarks) {
    filteredProjects = filteredProjects.filter((project) =>
      bookmarks.includes(project.id),
    );
  }

  return (
    <div className=" px-2">
      <div className="w-full overflow-x-auto ">
        <table className="w-full bg-red-50 border border-gray-200 rounded-xl overflow-hidden">
          {/* Table Head */}

          <thead className="bg-gray-200 text-gray-700">
            <tr>
              <th className="p-4 text-right">عنوان پروژه</th>
              <th className="p-4 text-right">دسته‌بندی</th>
              <th className="p-4 text-right">وضعیت</th>
              <th className="p-4 text-right">تاریخ</th>
              <th className="p-4 text-center">عملیات</th>
            </tr>
          </thead>
          {/* Table Body */}
          <tbody className="divide-y divide-gray-200">
            {loading ?
              <tr>
                <td colSpan={5} className="text-center p-4">
                  Loading...
                </td>
              </tr>
            : error ?
              <tr>
                <td colSpan={5} className="text-center p-4 text-red-500">
                  {error}
                </td>
              </tr>
            : filteredProjects.length === 0 ?
              <tr>
                <td colSpan={5} className="text-center p-5 text-gray-500">
                  پروژه ذخیره شده‌ای وجود ندارد.
                </td>
              </tr>
            : filteredProjects.map((project) => (
                <ProjectItem key={project.id} project={project} />
              ))
            }
          </tbody>
        </table>
      </div>
    </div>
  );
}
