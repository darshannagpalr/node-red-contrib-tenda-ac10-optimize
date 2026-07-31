const Socket = require("./socket");
const Packet = require("./packet");
const PacketID = require("./packet-id");
const Protocol = require("./protocol");
const Protobuf = require("./protobuf");

class TendaClient {

    constructor(host, username = "admin", password = "admin") {

        this.host = host;
        this.username = username;
        this.password = password;

        this.socket = new Socket(host);

        this.packetId = new PacketID();

    }

    async connect() {
        await this.socket.connect();
    }

    close() {
        this.socket.close();
    }

    async sendPacket(requestType, payload = Buffer.alloc(0)) {

        const packet = new Packet({

            messageType: Protocol.DIRECT_INFO,

            requestType: requestType,

            payload: payload,

            packetId: this.packetId.next()

        });

        return await this.socket.send(packet.build());

    }

    async login() {

        return await this.sendPacket(

            Protocol.REQ_LOGIN,

            Protobuf.encodeLogin(
                this.username,
                this.password
            )

        );

    }

    async routerInfo() {
        return await this.sendPacket(
            Protocol.REQ_ROUTER_INFO
        );
    }

    async wifiInfo() {
        return await this.sendPacket(
            Protocol.REQ_WIFI_INFO
        );
    }

    async networkInfo() {
        return await this.sendPacket(
            Protocol.REQ_NETWORK_INFO
        );
    }

    async wifiScan() {
        return await this.sendPacket(
            Protocol.REQ_WIFI_SCAN
        );
    }

    async optimize() {
        return await this.sendPacket(
            Protocol.REQ_WIFI_OPTIMIZE
        );
    }

}

module.exports = TendaClient;