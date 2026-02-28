const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const { z } = require('zod');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(helmet());
app.use(morgan('dev'));
app.use(express.json());

// Mock Data
const CLASSES = [
    { id: 1, name: 'Zumba Fitness', trainer: 'Sarah J.', time: '06:00 AM', duration: '50 mins', spots: 8, intensity: 'Medium', category: 'Dance' },
    { id: 2, name: 'Boxing Essentials', trainer: 'Mike Chen', time: '07:30 AM', duration: '45 mins', spots: 12, intensity: 'High', category: 'Combat' },
    { id: 3, name: 'HRX Full Body', trainer: 'Alex Rivera', time: '09:00 AM', duration: '55 mins', spots: 0, intensity: 'High', category: 'Strength' },
    { id: 4, name: 'Flow & Reset', trainer: 'Elena W.', time: '05:30 PM', duration: '60 mins', spots: 15, intensity: 'Low', category: 'Yoga' },
];

const LOCATIONS = [
    { id: 1, name: 'Downtown Elite', address: '234 Main St, Suite 100, NY', hours: '5AM - 11PM', status: 'OPEN' },
    { id: 2, name: 'Brooklyn Powerhouse', address: '45 Atlantic Ave, Brooklyn, NY', hours: '6AM - 10PM', status: 'OPEN' },
];

// Validation Schemas
const InquirySchema = z.object({
    name: z.string().min(2),
    email: z.string().email(),
    message: z.string().min(10).optional(),
    plan: z.string().optional()
});

// Routes
app.get('/api/health', (req, res) => {
    res.json({ status: 'up', timestamp: new Date() });
});

app.get('/api/classes', (req, res) => {
    res.json(CLASSES);
});

app.get('/api/locations', (req, res) => {
    res.json(LOCATIONS);
});

app.post('/api/inquiries', async (req, res) => {
    try {
        const validatedData = InquirySchema.parse(req.body);
        console.log('New Inquiry Received:', validatedData);

        // In a real app, you'd save to DB or send email via Resend
        // await resend.emails.send({...})

        res.status(201).json({
            success: true,
            message: 'Inquiry received! Our team will contact you soon.',
            id: Math.random().toString(36).substr(2, 9)
        });
    } catch (error) {
        res.status(400).json({ success: false, error: error.errors || 'Invalid request' });
    }
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
