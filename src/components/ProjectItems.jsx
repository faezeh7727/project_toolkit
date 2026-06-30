/** @format */
import { useDispatch } from "react-redux";
import StatusBadge from "./StatusBadge";
import { EllipsisVerticalIcon } from "@heroicons/react/24/outline";
export default function ProjectItem({ project }) {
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
        <button className=" p-2 rounded-lg hover:bg-gray-100 transition cursor-pointer">
          <EllipsisVerticalIcon className="w-5 h-5 text-gray-600" />
        </button>
      </td>
    </tr>
  );
}
