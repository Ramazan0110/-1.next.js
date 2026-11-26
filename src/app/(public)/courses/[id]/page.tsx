import { notFound } from "next/navigation";
import { courses } from "@/data/courses";

export function generateStaticParams() {
  return courses.map((c) => ({ id: c.id }));
}

export default async function CoursePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const course = courses.find((c) => c.id === id);

  if (!course) notFound();

  return (
    <>
      <h1 className="text-2xl font-bold">{course.title}</h1>
      <p>ID: {course.id}</p>
      <p>Тип: {course.type === "lecture" ? "Лекция" : "Практика"}</p>
    </>
  );
}
