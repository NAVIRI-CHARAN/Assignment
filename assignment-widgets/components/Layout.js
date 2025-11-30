import LeftPanel from './LeftPanel'

export default function Layout({ children }) {
  return (
    <div className="min-h-screen bg-[var(--page-bg)] p-6">
      <div className="min-h-screen grid grid-cols-1 md:grid-cols-2">
        {/* left panel visible on md+ (hidden on small screens) */}
        <div className="hidden md:flex">
          <LeftPanel />
        </div>

        {/* right column: widgets */}
        <div className="px-6 md:px-12 py-12 flex flex-col items-center md:items-start gap-6">
          {children}
        </div>
      </div>
    </div>
  )
}
