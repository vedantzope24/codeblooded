const algosdk = require('algosdk');
const fs = require('fs');

const ALGOD_TOKEN = '';
const ALGOD_SERVER = 'https://testnet-api.algonode.cloud';
const ALGOD_PORT = 443;

const algodClient = new algosdk.Algodv2(ALGOD_TOKEN, ALGOD_SERVER, ALGOD_PORT);

(async () => {
    try {
        const data = JSON.parse(fs.readFileSync('deployer_credentials.json', 'utf8'));
        const account = algosdk.mnemonicToSecretKey(data.mnemonic);
        console.log("Deploying with: " + account.addr);

        const params = await algodClient.getTransactionParams().do();

        const approvalSource = "#pragma version 10\nint 1";
        const clearSource = "#pragma version 10\nint 1";

        const approvalResult = await algodClient.compile(approvalSource).do();
        const clearResult = await algodClient.compile(clearSource).do();

        const approvalBin = new Uint8Array(Buffer.from(approvalResult.result, 'base64'));
        const clearBin = new Uint8Array(Buffer.from(clearResult.result, 'base64'));

        const txn = algosdk.makeApplicationCreateTxnFromObject({
            sender: account.addr,
            suggestedParams: params,
            onComplete: algosdk.OnApplicationComplete.NoOpOC,
            approvalProgram: approvalBin,
            clearProgram: clearBin,
            numLocalInts: 0,
            numLocalByteSlices: 0,
            numGlobalInts: 0,
            numGlobalByteSlices: 0,
            extraPages: 0
        });

        const signedTxn = txn.signTxn(account.sk);
        const sendResult = await algodClient.sendRawTransaction(signedTxn).do();
        console.log("Result content:", JSON.stringify(sendResult));
        console.log("Keys:", Object.keys(sendResult));
        const txId = sendResult.txId || sendResult.txID || sendResult.id || sendResult.txid;
        console.log("TxID resolved:", txId);

        const result = await algosdk.waitForConfirmation(algodClient, txId, 10);
        console.log("Confirmed! App ID:", result['application-index']);
        fs.writeFileSync('hello_app_id.txt', result['application-index'].toString());

    } catch (e) {
        console.error(e);
    }
})();
