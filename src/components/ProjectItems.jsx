/** @format */
import { useDispatch, useSelector } from "react-redux";
import StatusBadge from "./StatusBadge";
import { BookmarkIcon as BookmarkOutline } from "@heroicons/react/24/outline";
import { BookmarkIcon as BookmarkSolid } from "@heroicons/react/24/solid";
import { toggleBookmark } from "../features/projects/projectsSlice";
export default function ProjectItem({ project }) {
  const { bookmarks } = useSelector((state) => state.projects);
  const isBookmarked = bookmarks.includes(project.id);

  const dispatch = useDispatch();

  return (
    <tr className="hover:bg-gray-50 transition">
      <td className="p-4">{project.title}</td>

      <td className="p-4 text-gray-600">{project.category.title}</td>

      <td className="p-4">
        <StatusBadge status={project.status} />
      </td>

      <td className="p-4 text-gray-500">
        {new Date(project.createdAt).toLocaleDateString("fa-IR")}
      </td>

      <td className="p-4 text-center">
        <button
          onClick={() => dispatch(toggleBookmark(project.id))}
          className="cursor-pointer text-indigo-400 hover:text-indigo-800"
        >
          {isBookmarked ?
            <BookmarkSolid className="w-6 h-6 text-indigo-400" />
          : <BookmarkOutline className="w-6 h-6  text-indigo-400" />}
        </button>
      </td>
    </tr>
  );
}
