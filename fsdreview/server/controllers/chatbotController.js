const ChatbotHistory = require('../models/ChatbotHistory');

const farmingKnowledge = {
  'tomato disease': 'Common tomato diseases include Early Blight (brown spots with rings), Late Blight (dark water-soaked lesions), and Fusarium Wilt. Use copper-based fungicides for blight. Ensure proper spacing for air circulation. Remove infected leaves immediately.',
  'wheat disease': 'Wheat diseases include Rust (orange/yellow pustules), Powdery Mildew (white powder), and Smut (black spores). Apply propiconazole fungicide for rust. Use certified disease-resistant seeds.',
  'rice disease': 'Rice blast causes diamond-shaped lesions on leaves. Brown Plant Hopper causes yellowing. Use tricyclazole for blast. Maintain proper water levels and avoid excess nitrogen.',
  'fertilizer': 'NPK (Nitrogen-Phosphorus-Potassium) is the primary fertilizer. Nitrogen promotes leaf growth, Phosphorus supports root development, Potassium improves fruit quality. Apply urea for nitrogen, DAP for phosphorus, and MOP for potassium.',
  'irrigation': 'Drip irrigation saves 40-60% water compared to flood irrigation. Use sprinkler irrigation for vegetables. Water crops in early morning or evening to reduce evaporation. Monitor soil moisture before irrigating.',
  'pest control': 'Integrated Pest Management (IPM) combines biological, cultural, and chemical methods. Use neem oil spray for aphids and whiteflies. Install yellow sticky traps for flying insects. Introduce ladybugs to control aphids naturally.',
  'organic farming': 'Organic farming avoids synthetic chemicals. Use compost, vermicompost, and green manure. Neem cake is an excellent organic pesticide. Crop rotation prevents soil depletion and pest buildup.',
  'soil health': 'Maintain soil pH between 6.0-7.0 for most crops. Add lime to increase pH, sulfur to decrease it. Organic matter improves soil structure. Test soil every 2-3 years for nutrient levels.',
  'crop rotation': 'Rotate legumes (beans, peas) with cereals (wheat, rice) to fix nitrogen. Avoid planting same family crops consecutively. Rotation breaks pest and disease cycles. Include a fallow period for soil recovery.',
  'composting': 'Compost kitchen waste, crop residues, and animal manure. Maintain carbon-to-nitrogen ratio of 25:1. Turn compost every 2 weeks. Ready in 2-3 months. Apply 2-4 tons per acre.',
  'drip irrigation': 'Drip irrigation delivers water directly to roots. Install main line, sub-main, and lateral pipes. Use emitters with 2-4 liters/hour flow rate. Filter water to prevent clogging. Saves 50% water vs flood irrigation.',
  'greenhouse': 'Greenhouse farming extends growing season. Maintain temperature 20-30°C for most vegetables. Use shade nets in summer. Ensure proper ventilation to prevent fungal diseases. Hydroponics works well in greenhouses.',
  'seeds': 'Use certified seeds for better germination and yield. Treat seeds with fungicide before sowing. Store seeds in cool, dry place. Hybrid seeds give higher yield but cannot be saved for next season.',
  'harvest': 'Harvest at proper maturity for best quality. Rice: when 80% grains turn golden. Wheat: when grain is hard and golden. Tomato: when fully red. Avoid harvesting during rain to prevent fungal infection.',
  'weather': 'Monitor weather forecasts for farming decisions. Avoid spraying pesticides before rain. Irrigate before dry spells. Protect crops from frost using mulching or row covers. Hailstorm nets protect high-value crops.',
};

const getAnswer = (question) => {
  const q = question.toLowerCase();
  for (const [key, answer] of Object.entries(farmingKnowledge)) {
    if (q.includes(key) || key.split(' ').some(word => q.includes(word))) {
      return answer;
    }
  }
  return `Thank you for your farming question about "${question}". For best results: 1) Consult your local agricultural extension officer, 2) Test your soil regularly, 3) Use certified seeds and fertilizers, 4) Practice Integrated Pest Management (IPM), 5) Keep records of all farming activities. For specific crop advice, mention the crop name and issue you're facing.`;
};

const chat = async (req, res) => {
  try {
    const { question } = req.body;
    if (!question) return res.status(400).json({ message: 'Question is required' });

    const answer = getAnswer(question);
    const history = await ChatbotHistory.create({ userId: req.user._id, question, answer });
    res.json({ question, answer, _id: history._id, createdAt: history.createdAt });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const getHistory = async (req, res) => {
  try {
    const history = await ChatbotHistory.find({ userId: req.user._id }).sort({ createdAt: -1 }).limit(50);
    res.json(history);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { chat, getHistory };
