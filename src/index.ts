const express = require('express');
const inventoryRoutes = require('./routes/inventory');

const app = express();
app.use(express.json());

app.use('/', inventoryRoutes);

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});