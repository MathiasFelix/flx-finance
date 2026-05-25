function Sidebar({ page, setPage }) {
  return (
    <aside className="sidebar">
      <h2>FLX</h2>

      <nav>
        <p
          className={page === "dashboard" ? "active" : ""}
          onClick={() => setPage("dashboard")}
        >
          📊 Dashboard
        </p>

        <p
          className={page === "transactions" ? "active" : ""}
          onClick={() => setPage("transactions")}
        >
          💸 Transações
        </p>

        <p
          className={page === "reports" ? "active" : ""}
          onClick={() => setPage("reports")}
        >
          📑 Relatórios
        </p>

        <p
          className={page === "settings" ? "active" : ""}
          onClick={() => setPage("settings")}
        >
          ⚙️ Configurações
        </p>
      </nav>
    </aside>
  );
}

export default Sidebar;