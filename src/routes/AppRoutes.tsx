
import { Routes, Route } from 'react-router'

import { HomePage } from '../pages/HomePage'
import { ProjectDetailPage } from '../pages/ProjectDetailPage'
import { NotFoundPage } from '../pages/NotFoundPage'

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />

      <Route
        path="/projects/:id"
        element={<ProjectDetailPage />}
      />

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}
