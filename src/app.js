const express = require('express');
const cors = require('cors');
const routes = require('./routes/index');
const notFoundHandler = require('./middlewares/notFoundHandler');
const errorHandler = require('./middlewares/errorHandler');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/', routes);
app.use(notFoundHandler);
app.use(errorHandler);
module.exports = app;