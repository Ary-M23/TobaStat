
// import { useState } from 'react'
// import {
//   Search,
//   FileSpreadsheet,
//   ChevronRight
// } from 'lucide-react'

// import logoBPS from '../assets/bps toba.png'

// function PublicHeader({ search, setSearch, sheets = [] }) {
//   const [showSuggestions, setShowSuggestions] = useState(false)
//   const [searchFocused, setSearchFocused] = useState(false)

//   const filteredSheets = search.trim()
//     ? sheets.filter(sheet =>
//         sheet.toLowerCase().includes(search.trim().toLowerCase())
//       )
//     : []

//   const selectSheet = (sheet) => {
//     setSearch(sheet)
//     setShowSuggestions(false)
//   }

//   return (
//     <header className="fixed top-0 left-0 right-0 z-50 h-20 bg-[#172554] border-b border-blue-900">
//       <div className="h-full px-2 sm:px-5 md:px-8 flex items-center justify-between gap-2 sm:gap-4">

//         {/* KIRI: LOGO BPS DAN NAMA */}
//         <a
//           href="/"
//           className="flex items-center gap-2 shrink-0 min-w-0"
//           title="Kembali ke Dashboard"
//         >
// <div className="w-[140px] h-[76px] sm:w-[190px] sm:h-[90px] shrink-0 flex items-center justify-center">
//   <img
//     src={logoBPS}
//     alt="Logo BPS Kabupaten Toba"
//     className="w-full h-full object-contain"
//   />
// </div>

//           {/* <div className="min-w-0">
//             <h1 className="text-[10px] sm:text-sm font-bold text-white whitespace-nowrap">
//               BPS Kabupaten Toba
//             </h1>
//             <p className="hidden sm:block text-[10px] text-blue-200">
//               Badan Pusat Statistik
//             </p>
//           </div> */}
//         </a>

//         {/* TENGAH: PENCARIAN */}
//         <form
//           onSubmit={(e) => e.preventDefault()}
//           className={`
//             relative shrink-0 transition-all duration-300 ease-in-out
//             ${searchFocused
//               ? 'w-[48vw] sm:w-auto sm:flex-1 sm:max-w-xl'
//               : 'w-28 sm:w-auto sm:flex-1 sm:max-w-xl'
//             }
//           `}
//         >
//           <div className="relative">
//             <Search
//               size={19}
//               className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
//             />

//             <input
//               type="search"
//               value={search}
//               onFocus={() => {
//                 setSearchFocused(true)
//                 setShowSuggestions(true)
//               }}
//               onBlur={() => {
//                 setSearchFocused(false)
//                 setTimeout(() => setShowSuggestions(false), 150)
//               }}
//               onChange={(e) => {
//                 setSearch(e.target.value)
//                 setShowSuggestions(true)
//               }}
//               onKeyDown={(e) => {
//                 if (e.key === 'Escape') {
//                   setShowSuggestions(false)
//                   e.target.blur()
//                 }
//               }}
//               placeholder="Cari data..."
//               className="w-full h-10 pl-10 pr-3 rounded-xl bg-white text-xs sm:text-sm outline-none focus:ring-2 focus:ring-blue-300"
//             />

//             {/* SARAN PENCARIAN */}
//             {showSuggestions && search.trim() !== '' && (
//               <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-slate-200 rounded-xl shadow-xl overflow-hidden z-50 min-w-64">

//                 <div className="px-4 py-3 border-b border-slate-100">
//                   <p className="text-xs font-semibold text-slate-500">
//                     DATA DITEMUKAN ({filteredSheets.length})
//                   </p>
//                 </div>

//                 <div className="max-h-72 overflow-y-auto">
//                   {filteredSheets.length > 0 ? (
//                     filteredSheets.map((sheet, index) => (
//                       <button
//                         key={`${sheet}-${index}`}
//                         type="button"
//                         onMouseDown={(e) => e.preventDefault()}
//                         onClick={() => selectSheet(sheet)}
//                         className="w-full flex items-center justify-between gap-3 px-4 py-3 text-left hover:bg-blue-50 transition border-b border-slate-100 last:border-0"
//                       >
//                         <div className="flex items-center gap-3 min-w-0">
//                           <FileSpreadsheet
//                             size={19}
//                             className="shrink-0 text-blue-600"
//                           />

//                           <span className="text-sm font-medium text-slate-700 truncate">
//                             {sheet}
//                           </span>
//                         </div>

//                         <ChevronRight
//                           size={17}
//                           className="shrink-0 text-slate-400"
//                         />
//                       </button>
//                     ))
//                   ) : (
//                     <p className="px-4 py-5 text-sm text-slate-400 text-center">
//                       Data tidak ditemukan.
//                     </p>
//                   )}
//                 </div>
//               </div>
//             )}
//           </div>
//         </form>

//         {/* KANAN: TOBASTAT */}
//         <div className="shrink-0 text-right">
//           <h1 className="text-xs sm:text-lg font-bold text-white">
//             TobaStat
//           </h1>
//           <p className="text-[7px] sm:text-[10px] text-blue-200 tracking-wider whitespace-nowrap">
//             REGIONAL DATA PORTAL
//           </p>
//         </div>

//       </div>
//     </header>
//   )
// }

// export default PublicHeader



import { useState } from 'react'
import {
  Search,
  FileSpreadsheet,
  ChevronRight
} from 'lucide-react'

import logoBPS from '../assets/bps toba.png'

function PublicHeader({ search, setSearch, sheets = [] }) {
  const [showSuggestions, setShowSuggestions] = useState(false)
  const [searchFocused, setSearchFocused] = useState(false)

  const filteredSheets = search.trim()
    ? sheets.filter(sheet =>
        sheet.toLowerCase().includes(search.trim().toLowerCase())
      )
    : []

  const selectSheet = (sheet) => {
    setSearch(sheet)
    setShowSuggestions(false)
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 h-20 bg-[#172554] border-b border-blue-900">
      <div className="h-full px-2 sm:px-5 md:px-8 flex items-center justify-between gap-2 sm:gap-4">

        {/* KIRI: LOGO BPS */}
        <a
          href="/"
          className="flex items-center gap-2 shrink-0 min-w-0"
          title="Kembali ke Dashboard"
        >
          <div className="w-[140px] h-[76px] sm:w-[190px] sm:h-[90px] shrink-0 flex items-center justify-center">
            <img
              src={logoBPS}
              alt="Logo BPS Kabupaten Toba"
              className="w-full h-full object-contain"
            />
          </div>
        </a>

        {/* TENGAH: PENCARIAN */}
        <form
          onSubmit={(e) => e.preventDefault()}
          className={`
            relative shrink-0 transition-all duration-300 ease-in-out
            ${searchFocused
              ? 'w-[48vw] sm:w-auto sm:flex-1 sm:max-w-xl'
              : 'w-28 sm:w-auto sm:flex-1 sm:max-w-xl'
            }
          `}
        >
          <div className="relative">
            <Search
              size={19}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type="search"
              value={search}
              onFocus={() => {
                setSearchFocused(true)
                setShowSuggestions(true)
              }}
              onBlur={() => {
                setSearchFocused(false)
                setTimeout(() => setShowSuggestions(false), 150)
              }}
              onChange={(e) => {
                setSearch(e.target.value)
                setShowSuggestions(true)
              }}
              onKeyDown={(e) => {
                if (e.key === 'Escape') {
                  setShowSuggestions(false)
                  e.target.blur()
                }
              }}
              placeholder="Cari data..."
              className="w-full h-10 pl-10 pr-3 rounded-xl bg-white text-xs sm:text-sm outline-none focus:ring-2 focus:ring-blue-300"
            />

            {/* SARAN PENCARIAN */}
            {showSuggestions && search.trim() !== '' && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-slate-200 rounded-xl shadow-xl overflow-hidden z-50 min-w-64">

                <div className="px-4 py-3 border-b border-slate-100">
                  <p className="text-xs font-semibold text-slate-500">
                    DATA DITEMUKAN ({filteredSheets.length})
                  </p>
                </div>

                <div className="max-h-72 overflow-y-auto">
                  {filteredSheets.length > 0 ? (
                    filteredSheets.map((sheet, index) => (
                      <button
                        key={`${sheet}-${index}`}
                        type="button"
                        onMouseDown={(e) => e.preventDefault()}
                        onClick={() => selectSheet(sheet)}
                        className="w-full flex items-start justify-between gap-3 px-4 py-3 text-left hover:bg-blue-50 transition border-b border-slate-100 last:border-0"
                      >
                        <div className="flex items-start gap-3 flex-1 min-w-0">
                          <FileSpreadsheet
                            size={19}
                            className="shrink-0 text-blue-600 mt-0.5"
                          />

                          <span className="flex-1 min-w-0 text-sm font-medium text-slate-700 whitespace-normal break-words leading-relaxed">
                            {sheet}
                          </span>
                        </div>

                        <ChevronRight
                          size={17}
                          className="shrink-0 text-slate-400 mt-0.5"
                        />
                      </button>
                    ))
                  ) : (
                    <p className="px-4 py-5 text-sm text-slate-400 text-center">
                      Data tidak ditemukan.
                    </p>
                  )}
                </div>
              </div>
            )}
          </div>
        </form>

        {/* KANAN: TOBASTAT */}
        <div className="shrink-0 text-right">
          <h1 className="text-xs sm:text-lg font-bold text-white">
            TobaStat
          </h1>
          <p className="text-[7px] sm:text-[10px] text-blue-200 tracking-wider whitespace-nowrap">
            REGIONAL DATA PORTAL
          </p>
        </div>

      </div>
    </header>
  )
}

export default PublicHeader
