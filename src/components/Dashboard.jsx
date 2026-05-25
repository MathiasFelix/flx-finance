function Dashboard({
  income,
  expense,
  balance,
  transactions,
}) {
  return (
    <>
      <header className="header">
        <h1>Dashboard Financeiro</h1>
        <button>FLX Dashboard</button>
      </header>

      <section className="balance-card">
        <span>Saldo Atual</span>
        <h2>
          R${" "}
          {balance.toLocaleString("pt-BR", {
            minimumFractionDigits: 2,
          })}
        </h2>
      </section>

      <section className="cards">
        <div className="card">
          <h3>Receitas</h3>
          <p className="green">
            R${" "}
            {income.toLocaleString("pt-BR", {
              minimumFractionDigits: 2,
            })}
          </p>
        </div>

        <div className="card">
          <h3>Despesas</h3>
          <p className="red">
            R${" "}
            {expense.toLocaleString("pt-BR", {
              minimumFractionDigits: 2,
            })}
          </p>
        </div>

        <div className="card">
          <h3>Total de Transações</h3>
          <p>{transactions.length}</p>
        </div>
      </section>

      <section className="transactions">
        <h3>Últimas Transações</h3>

        {transactions.length === 0 ? (
          <p>Nenhuma transação cadastrada.</p>
        ) : (
          transactions
            .slice(-5)
            .reverse()
            .map((transaction) => (
              <div
                className="transaction"
                key={transaction.id}
              >
                <span>{transaction.name}</span>

                <strong
                  className={
                    transaction.type === "income"
                      ? "green"
                      : "red"
                  }
                >
                  {transaction.type === "income"
                    ? "+"
                    : "-"}{" "}
                  R${" "}
                  {transaction.amount.toLocaleString(
                    "pt-BR",
                    {
                      minimumFractionDigits: 2,
                    }
                  )}
                </strong>
              </div>
            ))
        )}
      </section>
    </>
  );
}

export default Dashboard;