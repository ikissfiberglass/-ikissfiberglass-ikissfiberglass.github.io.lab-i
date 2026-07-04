const app = require('./crud/app');

const port = process.env.PORT || 55644;

const server = app.listen(port, () => {
  console.log('Listening on ' + port);
});

server.on('error', (error) => {
  if (error.syscall !== 'listen') {
    throw error;
  }

  if (error.code === 'EADDRINUSE') {
    console.error('Port ' + port + ' is already in use');
    process.exit(1);
  }

  if (error.code === 'EACCES') {
    console.error('Port ' + port + ' requires elevated privileges');
    process.exit(1);
  }

  throw error;
});

