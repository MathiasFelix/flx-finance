import React, { useState } from "react";

const Transactions = ({ transactions, setTransactions }) => {
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("income");

  const handleAddTransaction = () => {
    if (!name || !amount) return;

    const newTransaction = {
      id: Date.now(),
      name,
      amount: Number(amount),
      type,
    };

    setTransactions([...transactions, newTransaction]);
    setName("");
    setAmount("");
    setType("income");
  };

  const handleDelete = (id) => {
    setTransactions(
      transactions.filter((transaction) => transaction.id !== id)
    );
  };

  return (
    <div className="transactions-page">
      <h1 className="page-title">Transações</h1><br></br>

      <div className="transaction-form">
        <input
          type="text"
          placeholder="Nome da transação"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="number"
          placeholder="Valor"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
        >
          <option value="income">Receita</option>
          <option value="expense">Despesa</option>
        </select>

        <button
          className="add-btn"
          onClick={handleAddTransaction}
        >
          + Adicionar
        </button>
      </div>

      <div className="transactions-card">
        <h2>Histórico</h2>

        {transactions.length === 0 ? (
          <p className="empty-text">
            Nenhuma transação cadastrada.
          </p>
        ) : (
          transactions.map((transaction) => (
            <div
              key={transaction.id}
              className="transaction-item"
            >
              <div>
                <h3>{transaction.name}</h3>

                <p
                  className={
                    transaction.type === "income"
                      ? "income"
                      : "expense"
                  }
                >
                  {transaction.type === "income"
                    ? "+ "
                    : "- "}
                  R$ {transaction.amount.toLocaleString("pt-BR")}
                </p>
              </div>

              <button
                className="delete-btn"
                onClick={() =>
                  handleDelete(transaction.id)
                }
              >
                ×
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Transactions;