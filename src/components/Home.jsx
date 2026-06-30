/** @format */

import Header from "../components/Header";
import ProjectList from "../components/ProjectList";
export default function Home() {
  return (
    <main className=" w-full max-w-7xl mx-auto  md:px-6 lg:px-8 py-6">
      <Header />
      <h1 className="text-3xl font-bold text-secondary m-5">لیست پروژه ها</h1>
      <ProjectList />
    </main>
  );
}
