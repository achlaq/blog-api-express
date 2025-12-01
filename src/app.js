const express = require('express');
const morgan = require('morgan');
const routes = require('./routes');
const notFound = require('./middlewares/not-found');
const errorHandler = require('./middlewares/error-handler');

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

if (process.env.NODE_ENV !== 'test') {
  app.use(morgan('dev'));
}


app.use('/api', routes);

app.use(notFound);

app.use(errorHandler);

module.exports = app;
