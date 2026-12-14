
import { useState } from 'react'
import {
  Search,
  MapPin,
  FileSpreadsheet,
  ChevronRight
} from 'lucide-react'

import logoBPS from '../assets/bps toba.png'

function PublicHeader({ search, setSearch, sheets = [] }) {
  const [showSuggestions, setShowSuggestions] = useState(false)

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
    <header className="fixed top-0 left-0 right-0 z-50 h-16 bg-[#172554] border-b border-blue-900">
      <div className="h-full px-5 md:px-8 flex items-center justify-between gap-4">

        {/* Logo dan nama TobaStat */}
        <div className="flex items-center gap-3 min-w-fit">
          <div className="w-50 h-20 shrink-0 flex items-center justify-center">
            <img
              src={logoBPS}
              alt="Logo BPS Kabupaten Toba"
              className="w-full h-full object-contain"
            />
          </div>

          {/* <div>
            <h1 className="text-lg font-bold text-white">
              TobaStat
            </h1>
            <p className="text-[10px] text-blue-200 tracking-wider">
              REGIONAL DATA PORTAL
            </p>
          </div> */}
        </div>

        {/* Kolom pencarian */}
        <form
          onSubmit={(e) => e.preventDefault()}
          className="flex-1 max-w-xl"
        >
          <div className="relative">
            <Search
              size={19}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type="search"
              value={search}
              onFocus={() => setShowSuggestions(true)}
              onChange={(e) => {
                setSearch(e.target.value)
                setShowSuggestions(true)
              }}
              onKeyDown={(e) => {
                if (e.key === 'Escape') {
                  setShowSuggestions(false)
                }
              }}
              placeholder="Cari data yang Anda inginkan..."
              className="w-full h-10 pl-11 pr-4 rounded-xl bg-white text-sm outline-none focus:ring-2 focus:ring-blue-300"
            />

            {/* Daftar saran pencarian */}
            {showSuggestions && search.trim() !== '' && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-slate-200 rounded-xl shadow-xl overflow-hidden">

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
                        className="w-full flex items-center justify-between gap-3 px-4 py-3 text-left hover:bg-blue-50 transition border-b border-slate-100 last:border-0"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <FileSpreadsheet
                            size={19}
                            className="shrink-0 text-blue-600"
                          />

                          <span className="text-sm font-medium text-slate-700 truncate">
                            {sheet}
                          </span>
                        </div>

                        <ChevronRight
                          size={17}
                          className="shrink-0 text-slate-400"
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

        {/* Lokasi
        <div className="hidden sm:flex items-center gap-2 text-blue-100">
          <MapPin size={16} />
          <span className="text-xs font-medium">
            Kabupaten Toba
          </span>
        </div> */}

                  <div>
            <h1 className="text-lg font-bold text-white">
              TobaStat
            </h1>
            <p className="text-[10px] text-blue-200 tracking-wider">
              REGIONAL DATA PORTAL
            </p>
          </div>

      </div>
    </header>
  )
}

export default PublicHeader
