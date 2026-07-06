import { useEffect, useState, useContext } from 'react';
import API from '../api/axios';
import AuthContext from '../context/AuthContext';
import Header from '../components/Header';
import { ExpenseCategoryPieInfo, MonthlyFinancialBarInfo } from '../components/DashboardCharts';

const Dashboard = () => {
    const { user } = useContext(AuthContext);
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await API.get('/dashboard');
                setData(res.data);
            } catch (error) {
                console.error('Error fetching dashboard data', error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    if (loading) return <div>Loading...</div>;

    return (
        <div className="min-h-screen bg-gray-100">
            <Header />
            <div className="p-6">
                <h1 className="text-3xl font-bold mb-6">Welcome, {user.name}</h1>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <div className="bg-white p-6 rounded shadow">
                        <h3 className="text-xl text-gray-500">Total Income</h3>
                        <p className="text-3xl font-bold text-green-600">${data?.totalIncome}</p>
                    </div>
                    <div className="bg-white p-6 rounded shadow">
                        <h3 className="text-xl text-gray-500">Total Expenses</h3>
                        <p className="text-3xl font-bold text-red-600">${data?.totalExpenses}</p>
                    </div>
                    <div className="bg-white p-6 rounded shadow">
                        <h3 className="text-xl text-gray-500">Net Profit</h3>
                        <p className={`text-3xl font-bold ${data?.netProfit >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                            ${data?.netProfit}
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-white p-6 rounded shadow">
                        <h3 className="text-xl font-bold mb-4">Monthly Financials</h3>
                        {data && <MonthlyFinancialBarInfo expenses={data.monthlyExpenses} income={data.monthlyIncome} />}
                    </div>
                    <div className="bg-white p-6 rounded shadow">
                        <h3 className="text-xl font-bold mb-4">Expense Breakdown</h3>
                        <div className="h-64 flex justify-center">
                            {data && <ExpenseCategoryPieInfo data={data.expenseByCategory} />}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
