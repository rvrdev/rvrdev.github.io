import { Outlet, ScrollRestoration } from 'react-router-dom'
import { Shell } from './Shell'

/** Layout for every route. Shell stays mounted across navigation, so the theme never resets or flashes. */
export function Root() {
  return (
    <Shell>
      <Outlet />
      <ScrollRestoration />
    </Shell>
  )
}
