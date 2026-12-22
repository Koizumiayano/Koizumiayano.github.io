import { NavLink } from "react-router";

const navigationItems = [
  { label: "ホーム", to: "/" },
  { label: "制作実績（確認用）", to: "/projects/sample" },
];

export function Navigation() {
  return (
    <nav aria-label="メインナビゲーション">
      <ul className="flex flex-wrap items-center gap-6">
        {navigationItems.map((item) => (
          <li key={item.to}>
            <NavLink
              to={item.to}
              end
              className={({ isActive }) =>
                isActive
                  ? "font-medium text-primary"
                  : "text-text hover:text-primary"
              }
            >
              {item.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}