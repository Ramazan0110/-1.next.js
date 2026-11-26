import Link from "next/link";
import { courses } from "@/data/courses";

export default function CoursesPage() {
  return (
    <>
      <h1 className="mb-4 text-2xl font-bold">Курсы</h1>
      <ul className="list-disc pl-5">
        {courses.map((c) => (
          <li key={c.id}>
            <Link href={`/courses/${c.id}`}>{c.title}</Link>
          </li>
        ))}
      </ul>
    </>
  );
}
