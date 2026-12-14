
import {
  Upload,
  Files,
  FileSpreadsheet,
  CheckCircle2,
  Plus,
} from 'lucide-react'

import AdminHeader from '../../components/AdminHeader'
import AdminSidebar from '../../components/AdminSidebar'

function DashboardAdmin({ files, onUpload }) {
  const handleFileChange = (e) => {
    onUpload(e.target.files)
    e.target.value = ''
  }

  const handleDrop = (e) => {
    e.preventDefault()
    onUpload(e.dataTransfer.files)
  }

  const formatSize = (size) => {
    if (size < 1024) return `${size} B`
    if (size < 1024 * 1024) return `${(size / 1024).toFixed(1)} KB`
    return `${(size / (1024 * 1024)).toFixed(2)} MB`
  }

  return (
    <div className="min-h-screen bg-slate-50">

      <AdminHeader />
      <AdminSidebar totalFiles={files.length} />

      <main className="pt-16 md:pl-64 min-h-screen">
        <div className="p-5 md:p-8 lg:p-10">

          <div className="mb-8">
            <p className="text-sm text-slate-400 mb-2">
              Beranda / Dashboard
            </p>

            <h2 className="text-2xl font-bold text-slate-800">
              Dashboard Admin
            </h2>

            <p className="text-sm text-slate-500 mt-1">
              Kelola dan unggah data statistik Kabupaten Toba.
            </p>
          </div>

          {/* STATISTIC CARD */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-8">

            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-500">
                    Total File Data
                  </p>

                  <h3 className="text-3xl font-bold text-slate-800 mt-2">
                    {files.length}
                  </h3>
                </div>

                <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center">
                  <Files className="text-blue-600" size={23} />
                </div>
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-500">
                    Format File
                  </p>

                  <h3 className="text-2xl font-bold text-slate-800 mt-2">
                    XLS / XLSX
                  </h3>
                </div>

                <div className="w-12 h-12 rounded-xl bg-green-50 flex items-center justify-center">
                  <FileSpreadsheet className="text-green-600" size={23} />
                </div>
              </div>
            </div>

          </div>

          {/* UPLOAD SECTION */}
          <section className="bg-white border border-slate-200 rounded-2xl p-6 md:p-8 shadow-sm">

            <div className="mb-6">
              <h3 className="text-lg font-bold text-slate-800">
                Upload Data Excel
              </h3>

              <p className="text-sm text-slate-500 mt-1">
                Tambahkan file Excel yang berisi data statistik Kabupaten Toba.
              </p>
            </div>

            <label
              onDragOver={(e) => e.preventDefault()}
              onDrop={handleDrop}
              className="border-2 border-dashed border-slate-300 rounded-2xl p-8 md:p-14 flex flex-col items-center text-center bg-slate-50 hover:bg-blue-50/50 hover:border-blue-400 transition cursor-pointer"
            >
              <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center mb-5">
                <Upload size={30} className="text-blue-600" />
              </div>

              <h4 className="text-base font-semibold text-slate-800">
                Pilih atau Tarik File Excel ke Sini
              </h4>

              <p className="text-sm text-slate-400 mt-2">
                Mendukung format .XLS dan .XLSX
              </p>

              <span className="mt-6 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-sm font-semibold flex items-center gap-2">
                <Plus size={18} />
                Pilih File Excel
              </span>

              <input
                type="file"
                accept=".xls,.xlsx"
                multiple
                onChange={handleFileChange}
                className="hidden"
              />
            </label>

            <div className="mt-5 flex items-start gap-2 text-xs text-slate-400">
              <CheckCircle2 size={15} className="text-green-500 shrink-0" />
              Pastikan file Excel berisi data yang benar sebelum diunggah.
            </div>

          </section>

          {/* RECENT DATA */}
          <section className="mt-8 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">

            <div className="flex items-center justify-between mb-5">
              <div>
                <h3 className="font-bold text-slate-800">
                  Data Terbaru
                </h3>

                <p className="text-xs text-slate-400 mt-1">
                  File yang baru ditambahkan
                </p>
              </div>

              <a
                href="/admin/list-data"
                className="text-sm font-semibold text-blue-600 hover:text-blue-700"
              >
                Lihat Semua
              </a>
            </div>

            {files.length === 0 ? (
              <p className="text-sm text-slate-400 text-center py-8">
                Belum ada file data.
              </p>
            ) : (
              files.slice(0, 3).map((file) => (
                <div
                  key={file.id}
                  className="flex items-center gap-3 py-3 border-t border-slate-100"
                >
                  <FileSpreadsheet className="text-green-600" size={23} />

                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-slate-700 truncate">
                      {file.name}
                    </p>

                    <p className="text-xs text-slate-400">
                      {formatSize(file.size)}
                    </p>
                  </div>
                </div>
              ))
            )}

          </section>

        </div>
      </main>
    </div>
  )
}

export default DashboardAdmin
