export default function Loading() {
  return (
    <main className="min-h-screen bg-black text-white flex">
      <div className="w-72 bg-zinc-900 border-r border-zinc-800" />

      <section className="flex-1 p-6">
        <div className="grid gap-6 lg:grid-cols-3 animate-pulse">
          <div className="h-56 rounded-3xl bg-zinc-900 lg:col-span-2" />

          <div className="h-56 rounded-3xl bg-zinc-900" />

          <div className="h-40 rounded-3xl bg-zinc-900" />
          <div className="h-40 rounded-3xl bg-zinc-900" />
          <div className="h-40 rounded-3xl bg-zinc-900" />
          <div className="h-40 rounded-3xl bg-zinc-900" />
        </div>
      </section>
    </main>
  );
}