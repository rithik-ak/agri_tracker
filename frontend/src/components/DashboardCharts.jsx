import { Bar, Pie } from 'react-chartjs-2';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
    ArcElement,
} from 'chart.js';

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
    ArcElement
);

export const ExpenseCategoryPieInfo = ({ data }) => {
    const chartData = {
        labels: data.map((d) => d._id),
        datasets: [
            {
                data: data.map((d) => d.total),
                backgroundColor: [
                    '#FF6384',
                    '#36A2EB',
                    '#FFCE56',
                    '#4BC0C0',
                    '#9966FF',
                    '#FF9F40',
                ],
            },
        ],
    };

    return <Pie data={chartData} />;
};

export const MonthlyFinancialBarInfo = ({ expenses, income }) => {
    // Merge months
    const months = Array.from({ length: 12 }, (_, i) => i + 1);

    const expenseData = months.map(m => {
        const found = expenses.find(e => e._id === m);
        return found ? found.total : 0;
    });

    const incomeData = months.map(m => {
        const found = income.find(e => e._id === m);
        return found ? found.total : 0;
    });

    const labels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

    const chartData = {
        labels,
        datasets: [
            {
                label: 'Expenses',
                data: expenseData,
                backgroundColor: 'rgba(255, 99, 132, 0.5)',
            },
            {
                label: 'Income',
                data: incomeData,
                backgroundColor: 'rgba(53, 162, 235, 0.5)',
            },
        ],
    };

    return <Bar data={chartData} />;
}
