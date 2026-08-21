import Header from "../components/Header";

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-black">
      <Header />

      <main className="mx-auto max-w-7xl px-6 py-10 lg:px-8">
        {children}
      </main>
    </div>
  );
}