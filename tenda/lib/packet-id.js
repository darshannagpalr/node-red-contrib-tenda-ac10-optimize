class PacketID {

    constructor(start = 0x9E) {
        this.value = start;
    }

    next() {

        const current = this.value;

        this.value++;

        if (this.value > 255) {
            this.value = 1;
        }

        return current;

    }

}

module.exports = PacketID;