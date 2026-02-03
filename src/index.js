require('dotenv').config();
const express = require('express');
const cors = require('cors');
const qualityCheckRoute = require('./routes/qualityCheck');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/mcp/artwork', qualityCheckRoute);

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`MCP running on port ${PORT}`));
