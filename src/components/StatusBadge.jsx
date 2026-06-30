/** @format */

export default function StatusBadge({ status }) {
  const isOpen = status === "OPEN";

  return (
    <span
      className={`inline-flex w-16 justify-center items-center py-1 rounded-full text-white font-medium
        ${isOpen ? "bg-green-500" : "bg-red-500"}`}
    >
      {isOpen ? "باز" : "بسته"}
    </span>
  );
}
