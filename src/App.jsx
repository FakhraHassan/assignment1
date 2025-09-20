import React from "react";
import "./App.css";
import ExpenseItem from "./components/ExpenseItem";

function App() {
  const expenses = [
    { title: "New TV", amount: 799.49, date: new Date(2021, 2, 12) },
    { title: "Car Insurance", amount: 294.67, date: new Date(2021, 2, 28) },
    { title: "New Desk (Wooden)", amount: 450, date: new Date(2021, 5, 12) },
  ];

  return (
    <div className="app">
      <h1 style={{ color: "white", textAlign: "center" }}>Expenses</h1>
      <div className="expenses">
        {expenses.map((expense, index) => (
          <ExpenseItem
            key={index}
            title={expense.title}
            amount={expense.amount}
            date={expense.date}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
