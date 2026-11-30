import express from 'express';

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

// Placeholder for routes
app.get('/', (req, res) => {
  res.send('API is running!');
});

// Implement actual routes here based on design decisions
// e.g., for appointment booking, status check, notifications

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});

export default app;
