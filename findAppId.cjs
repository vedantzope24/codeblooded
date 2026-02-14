const algosdk = require('algosdk');

const mnemonic = "boring million surround spatial because fence easy wise into welcome pepper focus seminar wrap casual field lab income garden vendor ceiling choose hand medal";
const indexerToken = "";
const indexerServer = "https://testnet-idx.algonode.cloud";
const indexerPort = 443;

async function findAppId() {
    console.log("Starting findAppId...");
    try {
        console.log("Recovering account...");
        const account = algosdk.mnemonicToSecretKey(mnemonic);
        console.log("Recovered Address:", account.addr);

        console.log("Initializing Indexer...");
        const indexerClient = new algosdk.Indexer(indexerToken, indexerServer, indexerPort);

        console.log("Querying Account Created Applications...");
        // Lookup account created applications
        const response = await indexerClient.lookupAccountCreatedApplications(account.addr).do();
        console.log("Query successful.");

        if (!response.applications || response.applications.length === 0) {
            console.log("No applications found for this account.");
            return;
        }

        // Sort by ID descending to get the latest
        const apps = response.applications.sort((a, b) => b.id - a.id);

        console.log("\nFOUND APPLICATIONS:");
        apps.forEach(app => {
            console.log(`- App ID: ${app.id} (Round: ${app['created-at-round']})`);
        });

        console.log(`\n✅ LATEST APP ID: ${apps[0].id}`);

    } catch (e) {
        console.error("FATAL ERROR CAUGHT:");
        console.error(e);
        if (e.response) {
            console.error("Response Status:", e.response.status);
            console.error("Response Text:", e.response.text);
        }
    }
}

findAppId();
