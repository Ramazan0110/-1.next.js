import Link from "next/link";

export default function PortalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen">
      <aside className="w-56 border-r p-4">
        <h2 className="mb-4 font-bold">Личный кабинет</h2>
        <nav className="flex flex-col gap-2">
          <Link href="/portal/dashboard">Дашборд</Link>
          <Link href="/portal/grades">Оценки</Link>
          <Link href="/portal/schedule">Расписание</Link>
        </nav>
      </aside>
      <main className="flex-1 p-6">{children}</main>
    </div>
  );
}
