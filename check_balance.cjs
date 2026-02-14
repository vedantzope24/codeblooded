const algosdk = require('algosdk');

const ALGOD_TOKEN = '';
const ALGOD_SERVER = 'https://testnet-api.algonode.cloud';
const ALGOD_PORT = 443;

const algodClient = new algosdk.Algodv2(ALGOD_TOKEN, ALGOD_SERVER, ALGOD_PORT);

const address = 'H5S54ECEO2YK5JVZ2PADUYVPTIQKRFEG4SWTUZ7EVFXG6WFFTYPJWLMEWE';

(async () => {
    try {
        const info = await algodClient.accountInformation(address).do();
        console.log(`Address: ${address}`);
        console.log(`Balance (microAlgos): ${info.amount}`);
        console.log(`Balance (ALGO): ${info.amount / 1_000_000}`);
    } catch (e) {
        console.error("Error fetching balance:", e);
    }
})();
