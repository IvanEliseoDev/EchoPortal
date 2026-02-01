
import { Outlet } from "react-router"

export const EchoLayout = () => {
  return (
   <div className={`font-sans antialiased `}>
      <Outlet />
   </div>
  )
}
