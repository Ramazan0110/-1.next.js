import Link from "next/link";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <header className="flex items-center justify-between border-b p-4">
        <nav className="flex gap-4">
          <Link href="/">Главная</Link>
          <Link href="/about">О колледже</Link>
          <Link href="/courses">Курсы</Link>
        </nav>
        <Link href="/portal/dashboard" className="font-semibold">
          Войти
        </Link>
      </header>
      <main className="p-6">{children}</main>
    </>
  );
}
