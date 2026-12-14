
import { Database, ShieldCheck } from 'lucide-react'

function AdminHeader() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 h-16 bg-[#172554] border-b border-blue-900">
      <div className="h-full px-5 md:px-8 flex items-center justify-between">

        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center">
            <Database size={21} className="text-white" />
          </div>

          <div>
            <h1 className="text-lg font-bold text-white">
              TobaStat Admin
            </h1>
            <p className="text-[10px] text-blue-200 tracking-wider">
              DATA MANAGEMENT SYSTEM
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-blue-100">
          <ShieldCheck size={18} />
          <span className="text-xs font-medium hidden sm:block">
            Administrator
          </span>
        </div>

      </div>
    </header>
  )
}

export default AdminHeader
