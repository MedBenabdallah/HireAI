import React from "react";
import logo from "../../assets/SOFTXAI.jpg";

export default function Layout({ children }) {
  return (
    <div className="appShell">
      <div className="bgFx" aria-hidden="true">
        <div className="orb orb--a" />
        <div className="orb orb--b" />
        <div className="gridFx" />
      </div>

      <header className="topbar">
        <div className="topbar__inner">
          <div className="brand">
            <img className="brand__logo" src={logo} alt="Soft X AI" />
            <div className="brand__text">
              <div className="brand__title">HireAI</div>
              <div className="brand__subtitle">Career coach IA • CV • Entretien • Orientation</div>
            </div>
          </div>

          <div className="topbar__badge">AI Era</div>
        </div>
      </header>

      <main className="page">
        <div className="page__content">{children}</div>
      </main>
    </div>
  );
}
