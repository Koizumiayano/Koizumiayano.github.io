import { Routes, Route } from "react-router";
import { RootLayout } from "../layouts/RootLayout";
import { DetailLayout } from "../layouts/DetailLayout";
import { HomePage } from "../pages/HomePage";
import { ProjectDetailPage } from "../pages/ProjectDetailPage";
import { NotFoundPage } from "../pages/NotFoundPage";

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<RootLayout />}>
        <Route index element={<HomePage />} />

        <Route element={<DetailLayout />}>
          <Route
            path="projects/:id"
            element={<ProjectDetailPage />}
          />
        </Route>

        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}