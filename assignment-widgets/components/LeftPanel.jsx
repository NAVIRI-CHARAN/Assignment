export default function LeftPanel() {
  return (
    <div className="h-full flex items-center justify-center px-6">
      {/* Card: change content to match your Figma */}
      <div className="w-full max-w-md bg-[#121215] rounded-2xl p-6 md:p-8 shadow-lg border border-white/6">
        <h2 className="text-sm font-semibold text-[var(--main-text)] mb-4">Official instructions</h2>
        <ol className="text-[var(--muted-text)] text-sm space-y-2 list-decimal pl-5">
          <li>Create a GitHub repository for the assignment; build with React or Next.js.</li>
          <li>You may use any styling / UI library (Tailwind CSS, shadcn, Chakra, Material UI).</li>
          <li>Keep left half of the screen empty (responsive for laptop, not mobile).</li>
          <li>Focus on the two widgets on the right side.</li>
          <li>The first widget has three tabs: "about me", "experiences", "recommended".</li>
          <li>Gallery widget: add photos by clicking "add image".</li>
          <li>All components should be responsive (desktop width ≥ 768px).</li>
          <li>Replicate exact UI: padding, margins, shadows, interactions.</li>
        </ol>
      </div>
    </div>
  )
}
