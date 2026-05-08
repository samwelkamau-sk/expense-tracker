import { useState } from "react";

function Form({ onAddExpense }) { 
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    category: '',
    amount: '',
    date: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const newExpense = { ...formData, id: Date.now() };
    onAddExpense(newExpense); 
    setFormData({ name: '', description: '', category: '', amount: '', date: '' });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <input 
        type="text" placeholder="Enter expense name" required
        className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:ring-1 focus:ring-black outline-none"
        value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})}
      />
     <input  
        type="text" placeholder="Enter expense description" required
        className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:ring-1 focus:ring-black outline-none transition-all"
        value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})}
        />
        <input
          type="text"
          placeholder="Enter expense category"
          required
          className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:ring-1 focus:ring-black outline-none transition-all"
          value={formData.category} onChange={(e) => setFormData({...formData, category: e.target.value})}
        />
        <input
          type="number"
          placeholder="Enter expense amount"
          required
          className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:ring-1 focus:ring-black outline-none transition-all"
          value={formData.amount} onChange={(e) => setFormData({...formData, amount: e.target.value})}
        />
        <input
          type="date"
          placeholder="Enter expense date"
          required
          className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:ring-1 focus:ring-black outline-none transition-all"
          value={formData.date} onChange={(e) => setFormData({...formData, date: e.target.value})}
        />
      <button type="submit" className="w-full bg-black text-white py-3 rounded-lg">
        Submit
      </button>
    </form>
  );
}

export default Form;  