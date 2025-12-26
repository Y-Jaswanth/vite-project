

import React from "react";
import { useTranslation } from "react-i18next";

function SideNav() {
  const { t } = useTranslation();

  return (
    <aside className="sidenav">
      <h3>{t("widgetsTitle")}</h3>
      <ul>
        <li>Dashboard</li>
        <li>Reports</li>
        <li>Settings</li>
      </ul>
    </aside>
  );
}

export default SideNav;


