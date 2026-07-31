const TendaClient = require("./lib/client");

module.exports = function (RED) {

    function TendaNode(config) {

        RED.nodes.createNode(this, config);

        const node = this;

        node.host = config.host;
        node.username = config.username;
        node.password = config.password;
        node.operation = config.operation;

        node.status({
            fill: "grey",
            shape: "ring",
            text: "idle"
        });

        node.on("input", async function (msg, send, done) {

            const client = new TendaClient(
                node.host,
                node.username,
                node.password
            );

            try {

                node.status({
                    fill: "blue",
                    shape: "dot",
                    text: "connecting"
                });

                await client.connect();

                node.status({
                    fill: "blue",
                    shape: "dot",
                    text: "logging in"
                });

                let response;

                if (node.operation !== "login") {
                    await client.login();
                }

                switch (node.operation) {

                    case "login":
                        response = await client.login();
                        break;

                    case "routerInfo":
                        response = await client.routerInfo();
                        break;

                    case "wifiInfo":
                        response = await client.wifiInfo();
                        break;

                    case "networkInfo":
                        response = await client.networkInfo();
                        break;

                    case "wifiScan":
                        response = await client.wifiScan();
                        break;

                    case "optimize":
                        response = await client.optimize();
                        break;

                    default:
                        throw new Error("Unknown operation: " + node.operation);

                }

                msg.payload = response;

                node.status({
                    fill: "green",
                    shape: "dot",
                    text: "success"
                });

                send(msg);

                done();

            } catch (err) {

                node.status({
                    fill: "red",
                    shape: "ring",
                    text: err.message
                });

                done(err);

            } finally {

                client.close();

            }

        });

    }

    RED.nodes.registerType("tenda-ac10", TendaNode);

};