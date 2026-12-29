export function ModulePlaceholder({ title }: { title: string }) {
  return (
    <>
      <h1 className="text-2xl font-semibold">{title}</h1>
      <p className="mt-2 text-muted">Modul ini belum dibuat.</p>
    </>
  )
}