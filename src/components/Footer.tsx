export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="fixed w-full bottom-0 mt-20 border-t border-(--line) px-4 py-3 sm:py-6 text-(--sea-ink-soft) bg-(--header-bg)">
      <div className="page-wrap flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
        <p className="m-0 text-sm">
          &copy; {year} DEVJOKES
        </p>
        <p className="island-kicker m-0">Built with TanStack Start</p>
      </div>
      
    </footer>
  )
}
