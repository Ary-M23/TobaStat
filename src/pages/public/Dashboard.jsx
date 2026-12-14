import { useState, useEffect } from 'react'
import {
  Database,
  ArrowRight,
  Search,
  FileSpreadsheet,
  ChevronRight,
} from 'lucide-react'

import PublicHeader from '../../components/PublicHeader'
import PublicSidebar from '../../components/PublicSidebar'

function Dashboard() {
  const [search, setSearch] = useState('')
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const [sheets, setSheets] = useState([])
  const [sheetsLoading, setSheetsLoading] = useState(true)
  const [sheetsError, setSheetsError] = useState('')

  // Mengambil daftar nama seluruh sheet
  useEffect(() => {
    const fetchSheets = async () => {
      try {
        setSheetsLoading(true)
        setSheetsError('')

        const response = await fetch(
          // 'http://localhost:5000/api/dashboard/sheets'
        'https://tobastat.enzonic.dev/api/dashboard/sheets'
        )

        const result = await response.json()

        if (!response.ok || !result.success) {
          throw new Error(result.message || 'Gagal mengambil daftar sheet')
        }

        setSheets(Array.isArray(result.data) ? result.data : [])
      } catch (err) {
        console.error('Kesalahan mengambil daftar sheet:', err)
        setSheetsError('Daftar data gagal dimuat.')
      } finally {
        setSheetsLoading(false)
      }
    }

    fetchSheets()
  }, [])

  // Mencari data berdasarkan nama sheet
  useEffect(() => {
    const keyword = search.trim()

    if (!keyword) {
      setResults([])
      setLoading(false)
      setError('')
      return
    }

    const controller = new AbortController()

    const delaySearch = setTimeout(async () => {
      try {
        setLoading(true)
        setError('')

        const response = await fetch(
          `http://localhost:5000/api/dashboard/search?q=${encodeURIComponent(keyword)}`,
          { signal: controller.signal }
        )

        const result = await response.json()

        if (!response.ok || !result.success) {
          throw new Error(result.message || 'Gagal mengambil data')
        }

        setResults(Array.isArray(result.data) ? result.data : [])
      } catch (err) {
        if (err.name !== 'AbortError') {
          console.error('Kesalahan pencarian:', err)
          setError('Terjadi kesalahan saat mengambil data.')
          setResults([])
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }, 300)

    return () => {
      clearTimeout(delaySearch)
      controller.abort()
    }
  }, [search])

  return (
    <div className="min-h-screen bg-slate-50">

<PublicHeader
  search={search}
  setSearch={setSearch}
  sheets={sheets}
/>

      <PublicSidebar />

      <main className="pt-16 md:pl-64 min-h-screen">
        <div className="p-5 md:p-8 lg:p-10">

          <div className="mb-8">
            <p className="text-sm text-slate-400 mb-2">
              Beranda / Dashboard
            </p>

            <h2 className="text-2xl font-bold text-slate-800">
              Dashboard
            </h2>

            <p className="text-sm text-slate-500 mt-1">
              Pusat informasi dan visualisasi data Kabupaten Toba.
            </p>
          </div>

          {search.trim() === '' ? (

            <section className="min-h-[65vh] bg-white border border-slate-200 rounded-2xl flex items-center justify-center p-6 md:p-10 shadow-sm">

              <div className="w-full max-w-4xl text-center">

                <div className="mx-auto mb-7 w-20 h-20 rounded-3xl bg-blue-50 flex items-center justify-center">
                  <Database
                    size={38}
                    strokeWidth={1.6}
                    className="text-blue-600"
                  />
                </div>

                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold mb-5">
                  <span className="w-2 h-2 rounded-full bg-blue-500" />
                  REGIONAL STATISTICS DASHBOARD
                </div>

                <h1 className="text-3xl md:text-4xl font-bold text-slate-900 leading-tight">
                  Selamat Datang di{' '}
                  <span className="text-blue-600">
                    TobaStat
                  </span>
                </h1>

                <p className="text-slate-500 text-sm md:text-base leading-relaxed mt-5 max-w-lg mx-auto">
                  Cari data yang Anda inginkan kapanpun dan dimanapun.
                  Temukan informasi dan statistik Kabupaten Toba
                  dalam satu platform yang mudah diakses.
                </p>

                <button
                  onClick={() => {
                    document.querySelector('input[type="search"]')?.focus()
                  }}
                  className="mt-8 inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-sm font-semibold transition shadow-lg shadow-blue-600/20"
                >
                  <Search size={17} />
                  Mulai Cari Data
                  <ArrowRight size={17} />
                </button>

                <p className="mt-8 text-xs text-slate-400">
                  Kabupaten Toba × Provinsi Sumatera Utara
                </p>

                {/* Daftar nama tab Google Sheets */}
                {/* <div className="mt-10 text-left">

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
                    <div>
                      <h3 className="text-lg font-bold text-slate-800">
                        Daftar Data Tersedia
                      </h3>

                      <p className="text-sm text-slate-500 mt-1">
                        Pilih data untuk melihat seluruh isi tabel.
                      </p>
                    </div>

                    {!sheetsLoading && !sheetsError && (
                      <span className="text-xs text-slate-500 bg-slate-100 px-3 py-1.5 rounded-full w-fit">
                        {sheets.length} Data tersedia
                      </span>
                    )}
                  </div>

                  {sheetsLoading && (
                    <p className="text-sm text-slate-500 text-center py-8">
                      Memuat daftar data...
                    </p>
                  )}

                  {!sheetsLoading && sheetsError && (
                    <p className="text-sm text-red-500 text-center py-8">
                      {sheetsError}
                    </p>
                  )}

                  {!sheetsLoading && !sheetsError && sheets.length === 0 && (
                    <p className="text-sm text-slate-500 text-center py-8">
                      Belum ada data tersedia.
                    </p>
                  )}

                  {!sheetsLoading && !sheetsError && sheets.length > 0 && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">

                      {sheets.map((sheet, index) => (
                        <button
                          key={`${sheet}-${index}`}
                          onClick={() => setSearch(sheet)}
                          className="group flex items-center justify-between gap-3 p-4 bg-white border border-slate-200 rounded-xl text-left hover:border-blue-400 hover:bg-blue-50/50 hover:shadow-md transition-all duration-200"
                        >
                          <div className="flex items-center gap-3 min-w-0">

                            <div className="w-11 h-11 shrink-0 rounded-xl bg-blue-50 flex items-center justify-center group-hover:bg-blue-100 transition">
                              <FileSpreadsheet
                                size={21}
                                className="text-blue-600"
                              />
                            </div>

                            <div className="min-w-0">
                              <p className="font-semibold text-sm text-slate-800 truncate">
                                {sheet}
                              </p>

                              <p className="text-xs text-slate-400 mt-1">
                                Lihat data
                              </p>
                            </div>

                          </div>

                          <ChevronRight
                            size={19}
                            className="shrink-0 text-slate-400 group-hover:text-blue-600 group-hover:translate-x-1 transition"
                          />
                        </button>
                      ))}

                    </div>
                  )}

                </div> */}

{/* Daftar nama tab Google Sheets */}
<div className="mt-10 text-left">

  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
    <div>
      <h3 className="text-lg font-bold text-slate-800">
        Daftar Data Tersedia
      </h3>

      <p className="text-sm text-slate-500 mt-1">
        Pilih data untuk melihat seluruh isi tabel.
      </p>
    </div>

    {!sheetsLoading && !sheetsError && (
      <span className="text-xs text-slate-500 bg-slate-100 px-3 py-1.5 rounded-full w-fit">
        {sheets.length} Data tersedia
      </span>
    )}
  </div>

  {sheetsLoading && (
    <p className="text-sm text-slate-500 text-center py-8">
      Memuat daftar data...
    </p>
  )}

  {!sheetsLoading && sheetsError && (
    <p className="text-sm text-red-500 text-center py-8">
      {sheetsError}
    </p>
  )}

  {!sheetsLoading && !sheetsError && sheets.length === 0 && (
    <p className="text-sm text-slate-500 text-center py-8">
      Belum ada data tersedia.
    </p>
  )}

  {!sheetsLoading && !sheetsError && sheets.length > 0 && (
    <div className="border border-slate-200 rounded-xl p-4 bg-slate-50/50">

      <div className="max-h-[190px] overflow-y-auto pr-2">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">

          {sheets.map((sheet, index) => (
            <button
              key={`${sheet}-${index}`}
              onClick={() => setSearch(sheet)}
              className="group flex items-center justify-between gap-3 p-4 bg-white border border-slate-200 rounded-xl text-left hover:border-blue-400 hover:bg-blue-50/50 hover:shadow-md transition-all duration-200"
            >
              <div className="flex items-center gap-3 min-w-0">

                <div className="w-11 h-11 shrink-0 rounded-xl bg-blue-50 flex items-center justify-center group-hover:bg-blue-100 transition">
                  <FileSpreadsheet
                    size={21}
                    className="text-blue-600"
                  />
                </div>

                <div className="min-w-0">
                  <p className="font-semibold text-sm text-slate-800 truncate">
                    {sheet}
                  </p>

                  <p className="text-xs text-slate-400 mt-1">
                    Lihat data
                  </p>
                </div>

              </div>

              <ChevronRight
                size={19}
                className="shrink-0 text-slate-400 group-hover:text-blue-600 group-hover:translate-x-1 transition"
              />
            </button>
          ))}

        </div>

      </div>
    </div>
  )}

</div>


              </div>
            </section>

          ) : (

            <section className="bg-white border border-slate-200 rounded-2xl p-5 md:p-8 shadow-sm">

              <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="text-xl font-bold text-slate-800">
                    Hasil Pencarian
                  </h3>

                  <p className="text-sm text-slate-500 mt-1">
                    Kata kunci:{' '}
                    <span className="font-semibold text-blue-600">
                      {search}
                    </span>
                  </p>
                </div>

                <button
                  onClick={() => setSearch('')}
                  className="text-sm text-blue-600 hover:text-blue-800 font-semibold"
                >
                  Kembali ke Dashboard
                </button>
              </div>

              {loading && (
                <p className="text-sm text-slate-500 py-8 text-center">
                  Sedang mencari data...
                </p>
              )}

              {!loading && error && (
                <p className="text-sm text-red-500 py-8 text-center">
                  {error}
                </p>
              )}

              {!loading && !error && results.length === 0 && (
                <div className="text-center py-12">
                  <Search size={35} className="mx-auto text-slate-300 mb-3" />

                  <p className="font-semibold text-slate-700">
                    Data tidak ditemukan
                  </p>

                  <p className="text-sm text-slate-400 mt-1">
                    Coba gunakan kata kunci pencarian lainnya.
                  </p>
                </div>
              )}

              {!loading && !error && results.length > 0 && (
                <div className="space-y-6">

                  <p className="text-sm text-slate-500">
                    Ditemukan {results.length} data.
                  </p>


{results.map((item, index) => {
  const merges = item.merges || []

  // Memeriksa apakah sel merupakan bagian dari penggabungan
  const getMerge = (rowIndex, cellIndex) =>
    merges.find(merge =>
      rowIndex >= merge.row &&
      rowIndex < merge.row + merge.rowSpan &&
      cellIndex >= merge.column &&
      cellIndex < merge.column + merge.colSpan
    )

  return (
    <div
      key={item.nama_sheet || index}
      className="border border-slate-200 rounded-xl overflow-hidden"
    >

      <div className="bg-slate-50 px-5 py-4 border-b border-slate-200">
        <h4 className="font-bold text-slate-800">
          {item.nama_sheet}
        </h4>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm text-center border-collapse">
          <tbody>
            {Array.isArray(item.tabel) && item.tabel.map((row, rowIndex) => (
              <tr
                key={rowIndex}
                className={
                  rowIndex < 2
                    ? 'bg-slate-100 font-semibold text-slate-700'
                    : 'bg-white text-slate-600'
                }
              >
                {Array.isArray(row) && row.map((cell, cellIndex) => {
                  const merge = getMerge(rowIndex, cellIndex)

                  // Lewati sel yang sudah tercakup penggabungan
                  if (
                    merge &&
                    (rowIndex !== merge.row ||
                     cellIndex !== merge.column)
                  ) {
                    return null
                  }

                  return (
                    <td
                      key={cellIndex}
                      colSpan={merge ? merge.colSpan : 1}
                      rowSpan={merge ? merge.rowSpan : 1}
                      className="border border-slate-200 px-4 py-3 whitespace-nowrap"
                    >
                      {cell || ''}
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  )
})}
                </div>
              )}

            </section>

          )}

        </div>
      </main>
    </div>
  )
}

export default Dashboard
