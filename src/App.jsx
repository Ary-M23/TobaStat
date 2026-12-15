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
