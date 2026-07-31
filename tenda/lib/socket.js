const net = require("net");
const CONSTANTS = require("./constants");

class TendaSocket {

    constructor(host, port = CONSTANTS.DEFAULT_PORT) {
        this.host = host;
        this.port = port;
        this.socket = null;
    }

    connect(timeout = CONSTANTS.CONNECT_TIMEOUT) {

        return new Promise((resolve, reject) => {

            this.socket = new net.Socket();

            this.socket.setTimeout(timeout);

            this.socket.once("connect", () => {
                resolve();
            });

            this.socket.once("timeout", () => {
                this.socket.destroy();
                reject(new Error("Connection timeout"));
            });

            this.socket.once("error", reject);

            this.socket.connect(this.port, this.host);

        });

    }

    send(buffer) {

        return new Promise((resolve, reject) => {

            this.socket.once("data", (data) => {
                console.log("RECV:", data.length, data.toString("hex"));
                resolve(data);
            });

            this.socket.once("error", reject);
            console.log("SEND:", buffer.length, buffer.toString("hex"));
            this.socket.write(buffer);

        });

    }

    close() {

        if (this.socket) {
            this.socket.end();
            this.socket.destroy();
            this.socket = null;
        }

    }

}

module.exports = TendaSocket;