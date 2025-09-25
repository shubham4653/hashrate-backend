import express from 'express';
import cookieParser from 'cookie-parser';
import cors from 'cors';


//routes import
import authRoutes from './routes/auth.routes.js';
import marketplaceRoutes from './routes/marketplace.routes.js';
import dismissedRoutes from './routes/dismissed.routes.js';
import uploadRoutes from './routes/upload.routes.js';

const app = express();

app.use(cors({
    origin: 'http://localhost:5173',
    methods: ['GET', 'POST', 'PATCH', 'DELETE', 'OPTIONS'],
    credentials: true,
    allowedHeaders: ['Content-Type', 'Authorization']
}));


app.use(express.json({limit: '16kb'}));
app.use(express.urlencoded({extended: true, limit: '16kb'}));
app.use(express.static('public'))
app.use(cookieParser())



// Basic health endpoint
app.get('/', (req, res) => {
    res.status(200).json({ ok: true, app: 'backend' })
})

// app.post('/debug', (req, res) => {
//   console.log('🧪 DEBUG BODY:', req.body);
//   res.json({ received: req.body });
// });



//routes declaration
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/marketplaces', marketplaceRoutes);
app.use('/api/v1/dismissed', dismissedRoutes);
app.use('/api/v1/upload', uploadRoutes);


export {app}
