const algosdk = require('algosdk');
const fs = require('fs');

const ALGOD_TOKEN = '';
const ALGOD_SERVER = 'https://testnet-api.algonode.cloud';
const ALGOD_PORT = 443;

const algodClient = new algosdk.Algodv2(ALGOD_TOKEN, ALGOD_SERVER, ALGOD_PORT);

(async () => {
    try {
        const params = await algodClient.getTransactionParams().do();
        const json = JSON.stringify(params, (key, value) =>
            typeof value === 'bigint' ? value.toString() : value
            , 2);
        fs.writeFileSync('params.json', json);
        console.log("Params saved.");
    } catch (e) {
        console.error(e);
    }
})();
