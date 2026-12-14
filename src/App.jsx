// // function App() {
// //   return (
// //     <div className="min-h-screen bg-slate-950 flex items-center justify-center">
// //       <div className="text-center">
// //         <h1 className="text-5xl font-bold text-white">
// //           TobaStat
// //         </h1>

// //         <p className="mt-3 text-slate-400">
// //           Regional Statistics Dashboard
// //         </p>

// //         <button className="mt-6 rounded-lg bg-blue-600 px-6 py-3 text-white hover:bg-blue-700 transition">
// //           Explore Dashboard
// //         </button>
// //       </div>
// //     </div>
// //   )
// // }

// // export default App


// import { useState } from 'react'
// import {
//   Search,
//   LayoutDashboard,
//   Database,
//   MapPin,
//   Menu,
//   X,
//   ArrowRight,
// } from 'lucide-react'

// function App() {
//   const [search, setSearch] = useState('')
//   const [sidebarOpen, setSidebarOpen] = useState(false)

//   const handleSearch = (e) => {
//     e.preventDefault()

//     if (!search.trim()) return

//     alert(
//       `Pencarian "${search}" akan tersedia setelah integrasi data selesai.`,
//     )
//   }

//   return (
//     <div className="min-h-screen bg-slate-50">

//       {/* HEADER */}

// {/* HEADER */}
// <header className="fixed top-0 left-0 right-0 z-50 h-16 bg-[#172554] border-b border-blue-900">
//   <div className="h-full px-5 md:px-8 flex items-center justify-between gap-4">

//     {/* Logo */}
//     <div className="flex items-center gap-3 min-w-fit">
//       <button
//         onClick={() => setSidebarOpen(!sidebarOpen)}
//         className="md:hidden p-2 rounded-lg hover:bg-blue-900 text-white"
//         aria-label="Toggle sidebar"
//       >
//         {sidebarOpen ? <X size={21} /> : <Menu size={21} />}
//       </button>

//       <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center">
//         <Database size={21} className="text-white" />
//       </div>

//       <div>
//         <h1 className="text-lg font-bold text-white leading-tight">
//           TobaStat
//         </h1>
//         <p className="text-[10px] text-blue-200 tracking-wider">
//           REGIONAL DATA PORTAL
//         </p>
//       </div>
//     </div>

//     {/* Search */}
//     <form onSubmit={handleSearch} className="flex-1 max-w-xl">
//       <div className="relative">
//         <Search
//           size={19}
//           className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
//         />

//         <input
//           type="search"
//           value={search}
//           onChange={(e) => setSearch(e.target.value)}
//           placeholder="Cari data yang Anda inginkan..."
//           className="w-full h-10 pl-11 pr-4 rounded-xl border border-slate-200 bg-white text-sm text-slate-700 outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-300"
//         />
//       </div>
//     </form>

//     {/* Location */}
//     <div className="hidden sm:flex items-center gap-2 text-blue-100">
//       <MapPin size={16} className="text-blue-300" />
//       <span className="text-xs font-medium">
//         Kabupaten Toba
//       </span>
//     </div>

//   </div>
// </header>

//       {/* SIDEBAR */}
//       <aside
//         className={`
//           fixed top-16 bottom-0 left-0 z-40
//           w-64 bg-white border-r border-slate-200
//           transition-transform duration-300
//           ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
//           md:translate-x-0
//         `}
//       >
//         <div className="p-5">

//           <p className="text-[11px] font-semibold text-slate-400 tracking-widest mb-4">
//             MENU UTAMA
//           </p>

//           <nav>
//             <a
//               href="/"
//               className="flex items-center gap-3 px-4 py-3 rounded-xl bg-blue-50 text-blue-700 font-semibold text-sm"
//             >
//               <LayoutDashboard size={19} />
//               Dashboard
//             </a>
//           </nav>

//         </div>

//         <div className="absolute bottom-0 left-0 right-0 p-5 border-t border-slate-100">
//           <p className="text-xs text-slate-400">
//             TobaStat
//           </p>
//           <p className="text-[11px] text-slate-400 mt-1">
//             Regional Statistics Dashboard
//           </p>
//         </div>
//       </aside>

//       {/* MOBILE OVERLAY */}
//       {sidebarOpen && (
//         <div
//           onClick={() => setSidebarOpen(false)}
//           className="fixed inset-0 bg-slate-900/30 z-30 md:hidden"
//         />
//       )}

//       {/* MAIN CONTENT */}
//       <main className="pt-16 md:pl-64 min-h-screen">

//         <div className="p-5 md:p-8 lg:p-10">

//           {/* Page Heading */}
//           <div className="mb-8">
//             <p className="text-sm text-slate-400 mb-2">
//               Dashboard
//             </p>

//             <h2 className="text-2xl font-bold text-slate-800">
//               Dashboard
//             </h2>

//             <p className="text-sm text-slate-500 mt-1">
//               Pusat informasi dan visualisasi data Kabupaten Toba.
//             </p>
//           </div>

//           {/* Welcome Section */}
//           <section className="min-h-[65vh] bg-white border border-slate-200 rounded-2xl flex items-center justify-center p-6 md:p-12 shadow-sm">

//             <div className="max-w-2xl text-center">

//               {/* Illustration Icon */}
//               <div className="mx-auto mb-7 w-20 h-20 rounded-3xl bg-blue-50 flex items-center justify-center">
//                 <Database
//                   size={38}
//                   strokeWidth={1.6}
//                   className="text-blue-600"
//                 />
//               </div>

//               {/* Welcome Text */}
//               <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold mb-5">
//                 <span className="w-2 h-2 rounded-full bg-blue-500" />
//                 REGIONAL STATISTICS DASHBOARD
//               </div>

//               <h1 className="text-3xl md:text-4xl font-bold text-slate-900 leading-tight">
//                 Selamat Datang di{' '}
//                 <span className="text-blue-600">
//                   TobaStat
//                 </span>
//               </h1>

//               <p className="text-slate-500 text-sm md:text-base leading-relaxed mt-5 max-w-lg mx-auto">
//                 Cari data yang Anda inginkan kapanpun dan dimanapun.
//                 Temukan informasi dan statistik Kabupaten Toba
//                 dalam satu platform yang mudah diakses.
//               </p>

//               {/* Search CTA */}
//               <button
//                 onClick={() => {
//                   document.querySelector('input[type="search"]')?.focus()
//                 }}
//                 className="mt-8 inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-sm font-semibold transition shadow-lg shadow-blue-600/20"
//               >
//                 Mulai Cari Data
//                 <ArrowRight size={17} />
//               </button>

//               <p className="mt-8 text-xs text-slate-400">
//                 Kabupaten Toba × Provinsi Sumatera Utara
//               </p>

//             </div>
//           </section>

//         </div>

//       </main>
//     </div>
//   )
// }

// export default App


import { useState } from 'react'
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from 'react-router-dom'

import Dashboard from './pages/public/Dashboard'
import DashboardAdmin from './pages/admin/DashboardAdmin'
import ListData from './pages/admin/ListData'

function App() {
  const [files, setFiles] = useState([])

  const handleUpload = (selectedFiles) => {
    const validFiles = Array.from(selectedFiles).filter((file) => {
      const extension = file.name.split('.').pop().toLowerCase()
      return ['xls', 'xlsx'].includes(extension)
    })

    const newFiles = validFiles.map((file) => ({
      id: crypto.randomUUID(),
      name: file.name,
      size: file.size,
      date: new Date(),
    }))

    setFiles((prev) => [...newFiles, ...prev])
  }

  const handleDelete = (id) => {
    setFiles((prev) => prev.filter((file) => file.id !== id))
  }

  return (
    <BrowserRouter>
      <Routes>

        {/* PUBLIC */}
        <Route
          path="/"
          element={<Dashboard />}
        />

        {/* ADMIN DASHBOARD */}
        <Route
          path="/admin"
          element={
            <DashboardAdmin
              files={files}
              onUpload={handleUpload}
            />
          }
        />

        {/* ADMIN LIST DATA */}
        <Route
          path="/admin/list-data"
          element={
            <ListData
              files={files}
              onDelete={handleDelete}
            />
          }
        />

        {/* PAGE NOT FOUND */}
        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />

      </Routes>
    </BrowserRouter>
  )
}

export default App
