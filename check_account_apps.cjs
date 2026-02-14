const algosdk = require('algosdk');
const fs = require('fs');

const ALGOD_TOKEN = '';
const ALGOD_SERVER = 'https://testnet-api.algonode.cloud';
const ALGOD_PORT = 443;

const algodClient = new algosdk.Algodv2(ALGOD_TOKEN, ALGOD_SERVER, ALGOD_PORT);

const address = 'H5S54ECEO2YK5JVZ2PADUYVPTIQKRFEG4SWTUZ7EVFXG6WFFTYPJWLMEWE';

(async () => {
    try {
        console.log(`Checking account info for: ${address}`);
        const info = await algodClient.accountInformation(address).do();

        console.log("Account Balance:", info.amount);
        console.log("Created Apps:", info['created-apps'] ? info['created-apps'].length : 0);

        if (info['created-apps'] && info['created-apps'].length > 0) {
            // Sort by round or ID to get the latest?
            // Usually the last one or largest ID is the latest.
            const apps = info['created-apps'];
            const latestApp = apps.sort((a, b) => b.id - a.id)[0];

            console.log("Latest App ID:", latestApp.id);
            console.log("Latest App Params:", JSON.stringify(latestApp.params));

            fs.writeFileSync('app_id.txt', latestApp.id.toString());
        } else {
            console.log("No apps found on this account.");
        }
    } catch (e) {
        console.error("Error checking account:", e);
    }
})();
