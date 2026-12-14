
import { LayoutDashboard, Files } from 'lucide-react'
import { NavLink } from 'react-router-dom'

function AdminSidebar({ totalFiles }) {
  const menuClass = ({ isActive }) =>
    `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition ${
      isActive
        ? 'bg-blue-50 text-blue-700'
        : 'text-slate-600 hover:bg-slate-50'
    }`

  return (
    <aside className="fixed top-16 bottom-0 left-0 w-64 bg-white border-r border-slate-200 hidden md:block">
      <div className="p-5">
        <p className="text-[11px] font-semibold text-slate-400 tracking-widest mb-4">
          MENU UTAMA
        </p>

        <nav className="space-y-2">
          <NavLink
            to="/admin"
            end
            className={menuClass}
          >
            <LayoutDashboard size={19} />
            Dashboard
          </NavLink>

          <NavLink
            to="/admin/list-data"
            className={menuClass}
          >
            <Files size={19} />
            List Data

            <span className="ml-auto text-xs bg-slate-100 px-2 py-0.5 rounded-full">
              {totalFiles}
            </span>
          </NavLink>
        </nav>
      </div>

      <div className="absolute bottom-0 left-0 right-0 p-5 border-t border-slate-100">
        <p className="text-xs text-slate-400">TobaStat Admin</p>
        <p className="text-[11px] text-slate-400 mt-1">
          Data Management System
        </p>
      </div>
    </aside>
  )
}

export default AdminSidebar
