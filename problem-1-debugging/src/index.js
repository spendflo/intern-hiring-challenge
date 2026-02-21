const express = require('express');
const { authenticate } = require('./middleware/auth');
const contractRoutes = require('./routes/contracts');

const app = express();

app.use(express.json());
app.use(authenticate);
app.use('/api/contracts', contractRoutes);

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({
    error: err.message || 'Internal server error',
  });
});

const PORT = process.env.PORT || 3000;

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

module.exports = app;
