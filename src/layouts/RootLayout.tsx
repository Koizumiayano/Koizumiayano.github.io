import { Outlet } from "react-router";
import { Header } from "../components/common/Header";
import { Footer } from "../components/common/Footer";

export function RootLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1">
        <div className="mx-auto w-full max-w-content px-gutter">
          <Outlet />
        </div>
      </main>

      <Footer />
    </div>
  );
}