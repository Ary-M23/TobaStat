
import {
  Files,
  FileSpreadsheet,
  Trash2,
  FolderOpen,
  Plus,
  CheckCircle2,
} from 'lucide-react'

import { Link } from 'react-router-dom'

import AdminHeader from '../../components/AdminHeader'
import AdminSidebar from '../../components/AdminSidebar'

function ListData({ files, onDelete }) {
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

          {/* PAGE HEADING */}
          <div className="mb-8">
            <p className="text-sm text-slate-400 mb-2">
              Beranda / List Data
            </p>

            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl font-bold text-slate-800">
                  List Data
                </h2>

                <p className="text-sm text-slate-500 mt-1">
                  Daftar file Excel yang telah ditambahkan ke sistem.
                </p>
              </div>

              <Link
                to="/admin"
                className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-sm font-semibold transition"
              >
                <Plus size={17} />
                Upload Data
              </Link>
            </div>
          </div>

          {/* FILE LIST */}
          <section className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">

            <div className="p-5 border-b border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Files size={19} className="text-blue-600" />

                <h3 className="font-bold text-slate-800">
                  Semua File Data
                </h3>
              </div>

              <span className="text-xs text-slate-500 bg-slate-100 px-3 py-1.5 rounded-full">
                {files.length} File
              </span>
            </div>

            {files.length === 0 ? (
              <div className="py-16 text-center">
                <FolderOpen
                  size={45}
                  className="mx-auto text-slate-300 mb-4"
                />

                <h4 className="font-semibold text-slate-700">
                  Belum Ada Data
                </h4>

                <p className="text-sm text-slate-400 mt-2">
                  Silakan unggah file Excel terlebih dahulu.
                </p>

                <Link
                  to="/admin"
                  className="inline-flex mt-5 text-sm font-semibold text-blue-600 hover:text-blue-700"
                >
                  Upload File Sekarang
                </Link>
              </div>
            ) : (
              <div className="divide-y divide-slate-100">

                {files.map((file) => (
                  <div
                    key={file.id}
                    className="p-5 flex items-center gap-3 hover:bg-slate-50 transition"
                  >
                    <div className="w-11 h-11 rounded-xl bg-green-50 flex items-center justify-center shrink-0">
                      <FileSpreadsheet
                        size={23}
                        className="text-green-600"
                      />
                    </div>

                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-slate-800 truncate">
                        {file.name}
                      </p>

                      <p className="text-xs text-slate-400 mt-1">
                        {formatSize(file.size)} ·{' '}
                        {file.date.toLocaleString('id-ID')}
                      </p>
                    </div>

                    <span className="hidden sm:flex items-center gap-1 text-xs text-green-600 bg-green-50 px-3 py-1.5 rounded-full">
                      <CheckCircle2 size={13} />
                      Ditambahkan
                    </span>

                    <button
                      onClick={() => onDelete(file.id)}
                      className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition"
                      title="Hapus file"
                      aria-label={`Hapus ${file.name}`}
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                ))}

              </div>
            )}

          </section>

        </div>
      </main>
    </div>
  )
}

export default ListData
