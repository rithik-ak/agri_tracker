import { useState, useEffect, useContext } from 'react';
import API from '../api/axios';
import Header from '../components/Header';
import AuthContext from '../context/AuthContext';

const Expenses = () => {
    const [expenses, setExpenses] = useState([]);
    const [formData, setFormData] = useState({
        category: '',
        amount: '',
        date: '',
        description: '',
        crop: '',
        season: '',
    });
    const [crops, setCrops] = useState([]);
    const [seasons, setSeasons] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const [expRes, cropRes, seasonRes] = await Promise.all([
                API.get('/expenses'),
                API.get('/crops'),
                API.get('/seasons'),
            ]);
            setExpenses(expRes.data);
            setCrops(cropRes.data);
            setSeasons(seasonRes.data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await API.post('/expenses', formData);
            fetchData(); // Refresh list
            setFormData({
                category: '',
                amount: '',
                date: '',
                description: '',
                crop: '',
                season: '',
            });
        } catch (error) {
            console.error(error);
            alert('Error adding expense');
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure?')) {
            try {
                await API.delete(`/expenses/${id}`);
                setExpenses(expenses.filter(e => e._id !== id));
            } catch (error) {
                console.error(error);
            }
        }
    }

    if (loading) return <div>Loading...</div>;

    return (
        <div className="min-h-screen bg-gray-100">
            <Header />
            <div className="p-6">
                <h1 className="text-3xl font-bold mb-6">Expenses</h1>

                <div className="bg-white p-6 rounded shadow mb-8">
                    <h2 className="text-xl font-bold mb-4">Add New Expense</h2>
                    <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <select
                            value={formData.crop}
                            onChange={(e) => setFormData({ ...formData, crop: e.target.value })}
                            className="border p-2 rounded"
                            required
                        >
                            <option value="">Select Crop</option>
                            {crops.map((c) => (
                                <option key={c._id} value={c._id}>{c.name}</option>
                            ))}
                        </select>
                        <select
                            value={formData.season}
                            onChange={(e) => setFormData({ ...formData, season: e.target.value })}
                            className="border p-2 rounded"
                            required
                        >
                            <option value="">Select Season</option>
                            {seasons.map((s) => (
                                <option key={s._id} value={s._id}>{s.name} ({s.year})</option>
                            ))}
                        </select>
                        <select
                            value={formData.category}
                            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                            className="border p-2 rounded"
                            required
                        >
                            <option value="">Select Category</option>
                            {['Seed', 'Fertilizer', 'Pesticide', 'Labor', 'Equipment', 'Irrigation', 'Transport', 'Other'].map((c) => (
                                <option key={c} value={c}>{c}</option>
                            ))}
                        </select>
                        <input
                            type="number"
                            placeholder="Amount"
                            value={formData.amount}
                            onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                            className="border p-2 rounded"
                            required
                        />
                        <input
                            type="date"
                            value={formData.date}
                            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                            className="border p-2 rounded"
                            required
                        />
                        <input
                            type="text"
                            placeholder="Description"
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            className="border p-2 rounded"
                        />
                        <button type="submit" className="bg-green-600 text-white p-2 rounded hover:bg-green-700 md:col-span-2">
                            Add Expense
                        </button>
                    </form>
                </div>

                <div className="bg-white p-6 rounded shadow overflow-x-auto">
                    <table className="min-w-full">
                        <thead>
                            <tr className="bg-gray-200">
                                <th className="p-2 text-left">Date</th>
                                <th className="p-2 text-left">Category</th>
                                <th className="p-2 text-left">Crop</th>
                                <th className="p-2 text-left">Season</th>
                                <th className="p-2 text-left">Amount</th>
                                <th className="p-2 text-left">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {expenses.map((expense) => (
                                <tr key={expense._id} className="border-b">
                                    <td className="p-2">{new Date(expense.date).toLocaleDateString()}</td>
                                    <td className="p-2">{expense.category}</td>
                                    <td className="p-2">{expense.crop?.name}</td>
                                    <td className="p-2">{expense.season?.name}</td>
                                    <td className="p-2 text-red-600 font-bold">-{expense.amount}</td>
                                    <td className="p-2">
                                        <button onClick={() => handleDelete(expense._id)} className="text-red-500 hover:text-red-700">Delete</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Expenses;
