import algosdk from 'algosdk';

const mnemonic = "boring million surround spatial because fence easy wise into welcome pepper focus seminar wrap casual field lab income garden vendor ceiling choose hand medal";
const indexerToken = "";
const indexerServer = "https://testnet-idx.algonode.cloud";
const indexerPort = 443;

async function findAppId() {
    try {
        const account = algosdk.mnemonicToSecretKey(mnemonic);
        console.log("Recovered Address:", account.addr);

        const indexerClient = new algosdk.Indexer(indexerToken, indexerServer, indexerPort);

        // Lookup account created applications
        const response = await indexerClient.lookupAccountCreatedApplications(account.addr).do();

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
        console.error("Error:", e);
    }
}

findAppId();
