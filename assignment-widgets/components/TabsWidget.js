import { useState, useRef } from 'react'
import WidgetShell from './WidgetShell'

export default function TabsWidget() {
  const [active, setActive] = useState('about')
  const tabs = ['about','experiences','recommended']
  const labels = { about: 'About Me', experiences: 'Experiences', recommended: 'Recommended' }
  const tabsRef = useRef([])

  function onKeyDown(e, idx) {
    if (e.key === 'ArrowRight') {
      const nxt = (idx + 1) % tabs.length
      tabsRef.current[nxt]?.focus()
      setActive(tabs[nxt])
    } else if (e.key === 'ArrowLeft') {
      const prev = (idx - 1 + tabs.length) % tabs.length
      tabsRef.current[prev]?.focus()
      setActive(tabs[prev])
    }
  }

  return (
    <WidgetShell>
      <div className="w-full">
        <div role="tablist" aria-label="Profile tabs" className="bg-[#1b1e22] rounded-full p-1 inline-flex gap-1">
          {tabs.map((t, i) => (
            <button
              key={t}
              ref={el => tabsRef.current[i] = el}
              role="tab"
              aria-selected={active === t}
              id={`tab-${t}`}
              aria-controls={`panel-${t}`}
              onClick={() => setActive(t)}
              onKeyDown={(e)=>onKeyDown(e,i)}
              className={"px-3 py-1 text-sm rounded-full transition " + (active===t ? 'bg-black text-white font-semibold shadow-[inset_0_-2px_6px_rgba(0,0,0,0.5)]' : 'text-[var(--muted-text)]')}
            >
              {labels[t]}
            </button>
          ))}
        </div>

        <div id={`panel-${active}`} role="tabpanel" aria-labelledby={`tab-${active}`} className="mt-4 h-40 overflow-y-auto pr-2">
          {active === 'about' && (
            <div className="space-y-3">
              <h3 className="text-lg font-semibold text-[var(--main-text)]">About me</h3>
              <p className="text-[var(--main-text)] italic leading-relaxed">
                My name is CHARAN, and I am from Vizag. I am currently pursuing my B.Tech at Visakha Institute of Engineering and Technology. I am a hardworking and self-motivated person with knowledge of programming languages like C, Java, C++ and HTML.
                My strengths include focusing on one concept at a time and not getting distracted by switching topics. Thank you.
              </p>
            </div>
          )}

          {active === 'experiences' && (
            <div className="space-y-3 text-[var(--main-text)]">
              <h3 className="text-lg font-semibold">Experiences</h3>
              <ul className="list-disc pl-5">
                <li>Frontend basics: HTML, CSS, JavaScript</li>
                <li>Studying data communication and networks</li>
                <li>Learning React and Next.js</li>
              </ul>
            </div>
          )}

          {active === 'recommended' && (
            <div className="space-y-3 text-[var(--main-text)]">
              <h3 className="text-lg font-semibold">Recommended</h3>
              <p>Practice projects: portfolio, gallery, and small web apps to improve full-stack skills.</p>
            </div>
          )}
        </div>
      </div>
    </WidgetShell>
  )
}
