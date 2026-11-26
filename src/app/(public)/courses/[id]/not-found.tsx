import Link from "next/link";

export default function CourseNotFound() {
  return (
    <>
      <h1 className="text-2xl font-bold">Курс не найден</h1>
      <Link href="/courses">← Ко всем курсам</Link>
    </>
  );
}
