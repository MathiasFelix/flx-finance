import "./Settings.css";

function Settings({ setTransactions }) {
  const clearAll = () => {
    localStorage.removeItem("FLX-transactions");
    setTransactions([]);
  };

  return (
    <div className="settings-page">
      <h1 className="page-title">Configurações</h1>

      <div className="settings-box">
        <div className="settings-header">
          <h3>Dados</h3>
          <span>Gerenciamento</span>
        </div>

        <p className="settings-description">
          Remova todas as transações armazenadas no sistema FLX.
          Essa ação é permanente e não poderá ser desfeita.
        </p>

        <div className="settings-actions">
          <button
            className="settings-btn"
            onClick={clearAll}
          >
            Limpar Dados
          </button>
        </div>
      </div>
    </div>
  );
}

export default Settings;