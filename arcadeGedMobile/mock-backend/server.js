const express = require('express');
const jsonServer = require('json-server');
const swaggerUi = require('swagger-ui-express');
const fs = require('fs');
const cors = require('cors');

const app = express();
const router = jsonServer.router('db.json');
const middlewares = jsonServer.defaults();

const openapiSpec = JSON.parse(fs.readFileSync('./openapi.json', 'utf8'));

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(openapiSpec));
app.use('/openapi.json', (req, res) => res.json(openapiSpec));

app.use(middlewares);
app.use("/v1",router);
app.use(cors({ origin: '*', credentials: true }));


const PORT = 8080;
app.listen(PORT, () => {
  console.log(`Mock server running at http://localhost:${PORT}`);
  console.log(`Swagger UI at     http://localhost:${PORT}/api-docs`);
});
