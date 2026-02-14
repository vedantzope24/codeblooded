const algosdk = require('algosdk');
const fs = require('fs');

const ALGOD_TOKEN = '';
const ALGOD_SERVER = 'https://testnet-api.algonode.cloud'; // Keep algonode for now as it doesn't need token usually
const ALGOD_PORT = 443;

const algodClient = new algosdk.Algodv2(ALGOD_TOKEN, ALGOD_SERVER, ALGOD_PORT);

const txId = fs.readFileSync('tx_id.txt', 'utf8').trim();

(async () => {
    try {
        console.log(`Checking status for TxID: ${txId}`);
        const info = await algodClient.pendingTransactionInformation(txId).do();
        console.log("Transaction Info Keys:", Object.keys(info));
        console.log("Transaction Info JSON:", JSON.stringify(info, (key, value) =>
            typeof value === 'bigint' ? value.toString() : value
            , 2));

        if (info['confirmed-round'] > 0 || info['confirmedRound'] > 0) {
            const appId = info['application-index'] || info['applicationIndex'] || info['created-application-index'];
            console.log("App ID Found:", appId);
            if (appId) fs.writeFileSync('app_id.txt', appId.toString());
        }
    } catch (e) {
        console.error("Error checking transaction:", e);
        if (e.response) {
            console.error("Response Status:", e.response.status);
            console.error("Response Text:", e.response.text);
        }
    }
})();
