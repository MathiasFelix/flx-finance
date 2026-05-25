import { useEffect, useState } from "react";
import Sidebar from "./components/Sidebar";
import Dashboard from "./components/Dashboard";
import Transactions from "./components/Transactions";
import Reports from "./components/Reports";
import Settings from "./pages/Settings";
import "./App.css"; // <-- aqui

function App() {
  const [page, setPage] = useState("dashboard");

  const [transactions, setTransactions] = useState(() => {
    const savedTransactions = localStorage.getItem("flx-transactions");

    return savedTransactions
      ? JSON.parse(savedTransactions)
      : [
          { id: 1, name: "Salário", amount: 4500, type: "income" },
          { id: 2, name: "Mercado", amount: 320, type: "expense" },
          { id: 3, name: "Internet", amount: 99, type: "expense" },
          { id: 4, name: "Freelance", amount: 850, type: "income" },
        ];
  });

  useEffect(() => {
    localStorage.setItem(
      "flx-transactions",
      JSON.stringify(transactions)
    );
  }, [transactions]);

  const addTransaction = (name, amount, type) => {
    const newTransaction = {
      id: Date.now(),
      name,
      amount: Number(amount),
      type,
    };

    setTransactions((prev) => [...prev, newTransaction]);
  };

  const removeTransaction = (id) => {
    setTransactions((prev) =>
      prev.filter((transaction) => transaction.id !== id)
    );
  };

  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((acc, t) => acc + t.amount, 0);

  const expense = transactions
    .filter((t) => t.type === "expense")
    .reduce((acc, t) => acc + t.amount, 0);

  const balance = income - expense;

  const renderPage = () => {
    switch (page) {
      case "transactions":
        return (
          <Transactions
            transactions={transactions}
            addTransaction={addTransaction}
            removeTransaction={removeTransaction}
          />
        );

      case "reports":
        return (
          <Reports
            income={income}
            expense={expense}
            balance={balance}
            transactions={transactions}
          />
        );

      case "settings":
        return <Settings setTransactions={setTransactions} />;

      default:
        return (
          <Dashboard
            income={income}
            expense={expense}
            balance={balance}
            transactions={transactions}
          />
        );
    }
  };

  return (
    <div className="app-container">
      <Sidebar page={page} setPage={setPage} />
      <main className="main-content">{renderPage()}</main>
    </div>
  );
}

export default App;