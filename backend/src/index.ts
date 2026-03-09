import express from 'express';
import cors from 'cors';
import cdomRoutes from './routes/cdom.js';
import climateRoutes from './routes/climate.js';
import concessionsRoutes from './routes/concessions.js';
import salmonRoutes from './routes/salmon.js';

const app = express();
const PORT = process.env.PORT || 3001;

// Middlewares
app.use(cors());
app.use(express.json());

// Main route
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', message: 'Observatorio API Proxy is running' });
});

// Layer Routes
app.use('/api/oceanography', cdomRoutes);
app.use('/api/climate', climateRoutes);
app.use('/api/concessions', concessionsRoutes);
app.use('/api/salmon', salmonRoutes);

app.listen(PORT, () => {
    console.log(`Backend proxy running on http://localhost:${PORT}`);
});
