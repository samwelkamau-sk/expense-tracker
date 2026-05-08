function Table({ expenses, searchTerm }) {
const filteredExpenses = expenses.filter(exp => 
    exp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    exp.category.toLowerCase().includes(searchTerm.toLowerCase())
  );
  localStorage.setItem("expenses", JSON.stringify(expenses));
  return (

  <div className="rounded-xl border border-gray-200 overflow-hidden shadow-sm">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-black text-white">
                  <th className="px-6 py-4 font-semibold uppercase tracking-wider">Expense</th>
                  <th className="px-6 py-4 font-semibold uppercase tracking-wider">Description</th>
                  <th className="px-6 py-4 font-semibold uppercase tracking-wider">Category</th>
                  <th className="px-6 py-4 font-semibold uppercase tracking-wider">Amount</th>
                  <th className="px-6 py-4 font-semibold uppercase tracking-wider">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredExpenses.map((expense, index) => (
                  <tr 
                    key={expense.id} 
                    className={`hover:bg-gray-50 transition-colors ${index % 2 !== 0 ? 'bg-gray-50/50' : 'bg-white'}`}
                  >
                    <td className="px-6 py-4 font-medium text-gray-900">{expense.name}</td>
                    <td className="px-6 py-4 text-gray-600">{expense.description}</td>
                    <td className="px-6 py-4 text-gray-600">{expense.category}</td>
                    <td className="px-6 py-4 font-semibold text-gray-900">{Number(expense.amount).toLocaleString()}</td>
                    <td className="px-6 py-4 text-gray-600">{expense.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
  );
}

export default Table;