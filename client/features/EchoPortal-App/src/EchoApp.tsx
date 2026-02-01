
import { RouterProvider } from 'react-router'
import { appRouter } from './AppRouter'

export const EchoApp = () => {
  return (
    <RouterProvider router={appRouter} />
  )
}
