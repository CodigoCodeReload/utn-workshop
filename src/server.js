const app = require('./app');

class Server {
  constructor(expressApp, port = 3000) {
    this.app = expressApp;
    this.port = port;
    this.serverInstance = null;
  }

  start() {
    this.serverInstance = this.app.listen(this.port, () => {
      console.log(`[Server]: Servidor ejecutándose en http://localhost:${this.port}`);
    });
  }

  stop() {
    if (this.serverInstance) {
      this.serverInstance.close(() => {
        console.log('[Server]: Servidor detenido');
      });
    }
  }
}

const server = new Server(app, process.env.PORT || 3000);
server.start();

module.exports = server;
