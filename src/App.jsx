import { useState } from "react";
import { useEffect } from "react";
import Form from "./components/form"
import Table from "./components/table"
import Search from "./components/search"
function App() {
  const [expenses, setExpenses] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  const addExpense = (newExpense) => {
    setExpenses([newExpense, ...expenses]);
  };
    useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <header className="mb-10">
        <h1 className="text-3xl font-bold text-gray-900">Expense Tracker</h1>
        <p className="text-gray-500">Start taking control of your finances and life.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm h-fit">
          <h2 className="text-lg font-semibold mb-1">Add Expense</h2>
          <p className="text-xs text-gray-400 mb-6 uppercase tracking-wider">Enter details below</p>
          <Form onAddExpense={addExpense} />
        </div>
        <div className="lg:col-span-2">
          <Search setSearchTerm={setSearchTerm} />
          <Table expenses={expenses} searchTerm={searchTerm} />
        </div>
      </div>
    </div>
  );
}

export default App; 
