export default function WidgetShell({ children, className = '' }) {
  return (
    <div className={'widget-shell ' + className}>
      {children}
    </div>
  )
}
