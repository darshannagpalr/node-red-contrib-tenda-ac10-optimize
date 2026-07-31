function encodeString(field, value) {

    const data = Buffer.from(value, "utf8");

    return Buffer.concat([
        Buffer.from([
            (field << 3) | 2,
            data.length
        ]),
        data
    ]);

}

function encodeLogin(username, password) {

    return Buffer.concat([
        encodeString(1, username),
        encodeString(2, password)
    ]);

}

module.exports = {
    encodeString,
    encodeLogin
};