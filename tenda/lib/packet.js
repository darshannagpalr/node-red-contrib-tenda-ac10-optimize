const PROTOCOL = require("./protocol");

class Packet {

    constructor({
        messageType,
        requestType,
        payload = Buffer.alloc(0),
        packetId = 1,
        compress = 0,
        encrypt = 0
    }) {

        this.messageType = messageType;
        this.requestType = requestType;
        this.payload = payload;

        this.packetId = packetId;
        this.compress = compress;
        this.encrypt = encrypt;

    }

    build() {

        const header = Buffer.alloc(16);

        header[0] =
            ((PROTOCOL.HEADER_VERSION & 0x0F) << 4) |
            (PROTOCOL.HEADER_LENGTH & 0x0F);

        header[1] =
            ((this.compress & 0x0F) << 4) |
            (this.encrypt & 0x0F);

        header[2] = PROTOCOL.SOURCE;

        header[3] = this.packetId & 0xFF;

        header.writeUInt16BE(this.messageType & 0xFFFF, 4);

        header.writeUInt16BE(this.payload.length & 0xFFFF, 6);

        header.writeUInt16BE(this.requestType & 0xFFFF, 8);

        header.writeUInt16BE(0, 10);

        header[12] = 1;

        header[13] = 0;
        header[14] = 0;
        header[15] = 0;

        return Buffer.concat([
            header,
            this.payload
        ]);

    }

}

module.exports = Packet;