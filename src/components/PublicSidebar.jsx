
// import { LayoutDashboard } from 'lucide-react'
// import { NavLink } from 'react-router-dom'

// function PublicSidebar({ onGoDashboard }) {
//   return (
//     <aside className="fixed top-16 bottom-0 left-0 w-64 z-50 bg-white border-r border-slate-200 hidden md:block">
//       <div className="p-5">
//         <p className="text-[11px] font-semibold text-slate-400 tracking-widest mb-4">
//           MENU UTAMA
//         </p>

//         <NavLink
//           to="/"
//           onClick={onGoDashboard}
//           className={({ isActive }) =>
//             // `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold ${
//             //   isActive
//             //     ? 'bg-blue-50 text-blue-700'
//             //     : 'text-slate-600 hover:bg-slate-50'
//             // }`
//             `relative z-50 flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold ${
//       isActive
//         ? 'bg-blue-50 text-blue-700'
//         : 'text-slate-600 hover:bg-slate-50'
//     }`
//           }
//         >
//           <LayoutDashboard size={19} />
//           Dashboard
//         </NavLink>
//       </div>

//       <div className="absolute bottom-0 left-0 right-0 p-5 border-t border-slate-100">
//         <p className="text-xs text-slate-400">TobaStat</p>
//         <p className="text-[11px] text-slate-400 mt-1">
//           Regional Statistics Dashboard
//         </p>
//       </div>
//     </aside>
//   )
// }

// export default PublicSidebar



import { LayoutDashboard } from 'lucide-react'
import { NavLink } from 'react-router-dom'

function PublicSidebar({ onGoDashboard }) {
  return (
    <aside className="fixed top-16 bottom-0 left-0 w-64 bg-white border-r border-slate-200 hidden md:block">
      <div className="p-5">
        <p className="text-[11px] font-semibold text-slate-400 tracking-widest mb-4">
          MENU UTAMA
        </p>

        <NavLink
          to="/"
          onClick={onGoDashboard}
          className={({ isActive }) =>
            `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold ${
              isActive
                ? 'bg-blue-50 text-blue-700'
                : 'text-slate-600 hover:bg-slate-50'
            }`
          }
        >
          <LayoutDashboard size={19} />
          Dashboard
        </NavLink>
      </div>

      <div className="absolute bottom-0 left-0 right-0 p-5 border-t border-slate-100">
        <p className="text-xs text-slate-400">TobaStat</p>
        <p className="text-[11px] text-slate-400 mt-1">
          Regional Statistics Dashboard
        </p>
      </div>
    </aside>
  )
}

export default PublicSidebar
