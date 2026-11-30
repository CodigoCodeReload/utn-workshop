const app = require('./app');

class Application {
  constructor(port = process.env.PORT || 3000) {
    this.port = port;
  }

  start() {
    this.server = app.listen(this.port, () => {
      console.log(`🚀 Servidor ejecutándose en el puerto http://localhost:${this.port}`);
    });
  }

  stop() {
    if (this.server) {
      this.server.close();
    }
  }
}

if (require.main === module) {
  const application = new Application();
  application.start();
}

module.exports = Application;
