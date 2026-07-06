import { useState, useEffect } from 'react';
import API from '../api/axios';
import Header from '../components/Header';

const Settings = () => {
    const [crops, setCrops] = useState([]);
    const [seasons, setSeasons] = useState([]);
    const [newCrop, setNewCrop] = useState('');
    const [newSeason, setNewSeason] = useState({ name: '', year: '' });

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const [cropRes, seasonRes] = await Promise.all([
                API.get('/crops'),
                API.get('/seasons'),
            ]);
            setCrops(cropRes.data);
            setSeasons(seasonRes.data);
        } catch (error) {
            console.error(error);
        }
    };

    const handleAddCrop = async (e) => {
        e.preventDefault();
        try {
            await API.post('/crops', { name: newCrop });
            setNewCrop('');
            fetchData();
        } catch (error) {
            alert('Error adding crop');
        }
    };

    const handleAddSeason = async (e) => {
        e.preventDefault();
        try {
            await API.post('/seasons', newSeason);
            setNewSeason({ name: '', year: '' });
            fetchData();
        } catch (error) {
            alert('Error adding season');
        }
    };

    return (
        <div className="min-h-screen bg-gray-100">
            <Header />
            <div className="p-6">
                <h1 className="text-3xl font-bold mb-6">Settings</h1>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Crops Section */}
                    <div className="bg-white p-6 rounded shadow">
                        <h2 className="text-xl font-bold mb-4">Manage Crops</h2>
                        <form onSubmit={handleAddCrop} className="flex gap-2 mb-4">
                            <input
                                type="text"
                                value={newCrop}
                                onChange={(e) => setNewCrop(e.target.value)}
                                placeholder="Crop Name"
                                className="border p-2 rounded flex-1"
                                required
                            />
                            <button type="submit" className="bg-green-600 text-white p-2 rounded">Add</button>
                        </form>
                        <ul className="list-disc pl-5">
                            {crops.map((c) => (
                                <li key={c._id}>{c.name}</li>
                            ))}
                        </ul>
                    </div>

                    {/* Seasons Section */}
                    <div className="bg-white p-6 rounded shadow">
                        <h2 className="text-xl font-bold mb-4">Manage Seasons</h2>
                        <form onSubmit={handleAddSeason} className="grid gap-2 mb-4">
                            <input
                                type="text"
                                value={newSeason.name}
                                onChange={(e) => setNewSeason({ ...newSeason, name: e.target.value })}
                                placeholder="Season Name (e.g. Kharif)"
                                className="border p-2 rounded"
                                required
                            />
                            <input
                                type="number"
                                value={newSeason.year}
                                onChange={(e) => setNewSeason({ ...newSeason, year: e.target.value })}
                                placeholder="Year"
                                className="border p-2 rounded"
                                required
                            />
                            <button type="submit" className="bg-green-600 text-white p-2 rounded">Add Season</button>
                        </form>
                        <ul className="list-disc pl-5">
                            {seasons.map((s) => (
                                <li key={s._id}>{s.name} - {s.year}</li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Settings;
