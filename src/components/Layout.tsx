import { Outlet } from 'react-router'

/** Shared shell for every page. Header and Footer get added here next. */
export function Layout() {
  return (
    <main>
      <Outlet />
    </main>
  )
}
