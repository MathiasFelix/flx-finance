import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";

function Reports({
  income,
  expense,
  balance,
  transactions,
}) {
  const generatePDF = () => {
    const doc = new jsPDF();

    // ========================
    // DADOS / ESTATÍSTICAS
    // ========================
    const totalTransactions = transactions.length;

    const highestIncome =
      Math.max(
        ...transactions
          .filter((t) => t.type === "income")
          .map((t) => t.amount),
        0
      );

    const highestExpense =
      Math.max(
        ...transactions
          .filter((t) => t.type === "expense")
          .map((t) => t.amount),
        0
      );

    const expenseTransactions = transactions.filter(
      (t) => t.type === "expense"
    );

    const averageExpense =
      expenseTransactions.length > 0
        ? expenseTransactions.reduce(
            (acc, t) => acc + t.amount,
            0
          ) / expenseTransactions.length
        : 0;

    // ========================
    // CABEÇALHO
    // ========================
    doc.setFillColor(15, 23, 42);
    doc.rect(0, 0, 210, 32, "F");

    doc.setTextColor(255, 255, 255);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(22);
    doc.text("FLX", 15, 15);

    doc.setFontSize(14);
    doc.text("Relatório Financeiro", 15, 24);

    // reset
    doc.setTextColor(0, 0, 0);

    // ========================
    // DATA
    // ========================
    doc.setFontSize(11);
    doc.setFont("helvetica", "normal");
    doc.text(
      `Gerado em: ${new Date().toLocaleDateString(
        "pt-BR"
      )} ${new Date().toLocaleTimeString("pt-BR")}`,
      15,
      42
    );

    // ========================
    // RESUMO FINANCEIRO
    // ========================
    doc.setFont("helvetica", "bold");
    doc.setFontSize(16);
    doc.text("Resumo Financeiro", 15, 55);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(12);

    doc.text(
      `Receitas Totais: R$ ${income.toLocaleString(
        "pt-BR",
        {
          minimumFractionDigits: 2,
        }
      )}`,
      20,
      70
    );

    doc.text(
      `Despesas Totais: R$ ${expense.toLocaleString(
        "pt-BR",
        {
          minimumFractionDigits: 2,
        }
      )}`,
      20,
      80
    );

    doc.text(
      `Saldo Final: R$ ${balance.toLocaleString(
        "pt-BR",
        {
          minimumFractionDigits: 2,
        }
      )}`,
      20,
      90
    );

    // ========================
    // INDICADORES
    // ========================
    doc.setFont("helvetica", "bold");
    doc.setFontSize(16);
    doc.text("Indicadores", 15, 110);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(12);

    doc.text(
      `Total de Transações: ${totalTransactions}`,
      20,
      125
    );

    doc.text(
      `Maior Receita: R$ ${highestIncome.toLocaleString(
        "pt-BR",
        {
          minimumFractionDigits: 2,
        }
      )}`,
      20,
      135
    );

    doc.text(
      `Maior Despesa: R$ ${highestExpense.toLocaleString(
        "pt-BR",
        {
          minimumFractionDigits: 2,
        }
      )}`,
      20,
      145
    );

    doc.text(
      `Média de Gastos: R$ ${averageExpense.toLocaleString(
        "pt-BR",
        {
          minimumFractionDigits: 2,
        }
      )}`,
      20,
      155
    );

    // ========================
    // TABELA DE TRANSAÇÕES
    // ========================
    autoTable(doc, {
      startY: 170,
      head: [["Nome", "Tipo", "Valor"]],
      body: transactions.map((t) => [
        t.name,
        t.type === "income"
          ? "Receita"
          : "Despesa",
        `R$ ${t.amount.toLocaleString("pt-BR", {
          minimumFractionDigits: 2,
        })}`,
      ]),
      theme: "grid",
      headStyles: {
        fillColor: [15, 23, 42],
      },
      styles: {
        fontSize: 10,
        cellPadding: 4,
      },
    });

    // ========================
    // RODAPÉ
    // ========================
    const finalY =
      doc.lastAutoTable.finalY + 20;

    doc.setFontSize(10);
    doc.setTextColor(120);

    doc.text(
      "Gerado automaticamente pelo sistema financeiro FLX",
      15,
      finalY
    );

    // ========================
    // SAVE
    // ========================
    const today =
      new Date().toLocaleDateString("pt-BR");

    doc.save(
      `relatorio-financeiro-${today}.pdf`
    );
  };

  return (
    <>
      <header className="header">
        <h1>Relatórios</h1>

        <button onClick={generatePDF}>
          Exportar PDF
        </button>
      </header>

      <section className="cards">
        <div className="card">
          <h3>Receitas Totais</h3>
          <p className="green">
            R${" "}
            {income.toLocaleString("pt-BR", {
              minimumFractionDigits: 2,
            })}
          </p>
        </div>

        <div className="card">
          <h3>Despesas Totais</h3>
          <p className="red">
            R${" "}
            {expense.toLocaleString("pt-BR", {
              minimumFractionDigits: 2,
            })}
          </p>
        </div>

        <div className="card">
          <h3>Saldo Final</h3>
          <p>
            R${" "}
            {balance.toLocaleString("pt-BR", {
              minimumFractionDigits: 2,
            })}
          </p>
        </div>
      </section>
    </>
  );
}

export default Reports;