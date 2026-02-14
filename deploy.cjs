const algosdk = require('algosdk');
const fs = require('fs');
const path = require('path');

// Config
const ALGOD_TOKEN = '';
const ALGOD_SERVER = 'https://testnet-api.algonode.cloud';
const ALGOD_PORT = 443;

const algodClient = new algosdk.Algodv2(ALGOD_TOKEN, ALGOD_SERVER, ALGOD_PORT);

// TEAL Source (Embedded for simplicity, or we can read files)
const APPROVAL_SOURCE = `#pragma version 10
txn ApplicationID
int 0
==
bnz main_l24
txn OnCompletion
int OptIn
==
bnz main_l23
txn OnCompletion
int CloseOut
==
bnz main_l22
txn OnCompletion
int UpdateApplication
==
bnz main_l21
txn OnCompletion
int DeleteApplication
==
bnz main_l20
txn OnCompletion
int NoOp
==
bnz main_l7
err
main_l7:
txna ApplicationArgs 0
byte "start_circle"
==
bnz main_l19
txna ApplicationArgs 0
byte "make_payment"
==
bnz main_l18
txna ApplicationArgs 0
byte "distribute_payout"
==
bnz main_l17
txna ApplicationArgs 0
byte "advance_round"
==
bnz main_l16
txna ApplicationArgs 0
byte "mark_defaulter"
==
bnz main_l15
txna ApplicationArgs 0
byte "request_refund"
==
bnz main_l14
err
main_l14:
byte "circle_active"
app_global_get
int 2
==
assert
txn Sender
callsub ismember_1
assert
txn Sender
byte "has_received"
app_local_get
int 0
==
assert
txn Sender
byte "total_paid"
app_local_get
int 0
>
assert
itxn_begin
int pay
itxn_field TypeEnum
txn Sender
itxn_field Receiver
txn Sender
byte "total_paid"
app_local_get
itxn_field Amount
int 0
itxn_field Fee
itxn_submit
txn Sender
byte "total_paid"
int 0
app_local_put
int 1
return
main_l15:
callsub iscreator_0
assert
byte "circle_active"
app_global_get
int 1
==
assert
txna Accounts 1
byte "is_defaulter"
int 1
app_local_put
byte "circle_active"
int 2
app_global_put
int 1
return
main_l16:
callsub iscreator_0
assert
byte "current_round"
byte "current_round"
app_global_get
int 1
+
app_global_put
byte "round_start_time"
global LatestTimestamp
app_global_put
int 1
return
main_l17:
byte "circle_active"
app_global_get
int 1
==
assert
callsub iscreator_0
assert
itxn_begin
int pay
itxn_field TypeEnum
txna Accounts 1
itxn_field Receiver
byte "weekly_amount"
app_global_get
byte "total_members"
app_global_get
*
itxn_field Amount
int 0
itxn_field Fee
itxn_submit
int 1
return
main_l18:
byte "circle_active"
app_global_get
int 1
==
assert
txn Sender
callsub ismember_1
assert
txn Sender
byte "is_defaulter"
app_local_get
int 0
==
assert
txn Sender
byte "paid_this_round"
app_local_get
int 0
==
assert
txn GroupIndex
int 1
-
gtxns TypeEnum
int pay
==
assert
txn GroupIndex
int 1
-
gtxns Receiver
global CurrentApplicationAddress
==
assert
txn GroupIndex
int 1
-
gtxns Amount
byte "weekly_amount"
app_global_get
==
assert
txn GroupIndex
int 1
-
gtxns Sender
txn Sender
==
assert
txn Sender
byte "paid_this_round"
int 1
app_local_put
txn Sender
byte "total_paid"
txn Sender
byte "total_paid"
app_local_get
byte "weekly_amount"
app_global_get
+
app_local_put
int 1
return
main_l19:
callsub iscreator_0
assert
byte "circle_active"
app_global_get
int 0
==
assert
byte "total_members"
app_global_get
int 3
>=
assert
byte "circle_active"
int 1
app_global_put
byte "current_round"
int 0
app_global_put
byte "round_start_time"
global LatestTimestamp
app_global_put
int 1
return
main_l20:
callsub iscreator_0
return
main_l21:
callsub iscreator_0
return
main_l22:
int 0
return
main_l23:
byte "circle_active"
app_global_get
int 0
==
assert
byte "total_members"
app_global_get
int 20
<
assert
txn Sender
byte "is_member"
int 1
app_local_put
txn Sender
byte "member_index"
byte "total_members"
app_global_get
app_local_put
txn Sender
byte "paid_this_round"
int 0
app_local_put
txn Sender
byte "is_defaulter"
int 0
app_local_put
txn Sender
byte "total_paid"
int 0
app_local_put
txn Sender
byte "has_received"
int 0
app_local_put
byte "total_members"
byte "total_members"
app_global_get
int 1
+
app_global_put
int 1
return
main_l24:
byte "circle_active"
int 0
app_global_put
byte "current_round"
int 0
app_global_put
byte "weekly_amount"
txna ApplicationArgs 0
btoi
app_global_put
byte "total_members"
int 0
app_global_put
byte "week_duration"
int 604800
app_global_put
byte "round_start_time"
int 0
app_global_put
byte "creator"
txn Sender
app_global_put
int 1
return
iscreator_0:
proto 0 1
txn Sender
byte "creator"
app_global_get
==
retsub
ismember_1:
proto 1 1
frame_dig -1
byte "is_member"
app_local_get
retsub`;

const CLEAR_SOURCE = `#pragma version 10
int 1
return`;

async function compileProgram(client, source) {
    const encoder = new TextEncoder();
    const programBytes = encoder.encode(source);
    const compileResponse = await client.compile(programBytes).do();
    return new Uint8Array(Buffer.from(compileResponse.result, 'base64'));
}

async function main() {
    console.log("🚀 Starting ROSCA Deployment...");

    // 1. Get Account from file
    let account, mnemonic;
    try {
        const data = JSON.parse(fs.readFileSync('deployer_credentials.json', 'utf8'));
        mnemonic = data.mnemonic;
        account = algosdk.mnemonicToSecretKey(mnemonic);
        console.log("Existing account loaded: " + account.addr);
    } catch (e) {
        console.error("Could not load deployer_credentials.json. Generating new...");
        account = algosdk.generateAccount();
        mnemonic = algosdk.secretKeyToMnemonic(account.sk);
    }

    console.log("\\n---------------------------------------------------");
    console.log("👤 DEPLOYER ACCOUNT");
    console.log("---------------------------------------------------");
    console.log("Address:  " + account.addr);
    console.log("---------------------------------------------------");
    console.log("Address:  " + account.addr);
    console.log("Mnemonic: " + mnemonic);
    console.log("---------------------------------------------------");
    console.log("\\n⚠️  PLEASE SAVE THIS MNEMONIC SECURELY! ⚠️\\n");

    // 2. Check Funds (No Loop)
    try {
        const accountInfo = await algodClient.accountInformation(account.addr).do();
        const balance = accountInfo.amount;
        console.log(`Balance: ${balance} microAlgos`);
        if (balance < 1000) console.warn("WARNING: Low balance!");
    } catch (e) {
        console.warn("Could not check balance, proceeding anyway...");
    }

    // 3. Deploy
    console.log("\\n🔨 Compiling Contracts...");
    const approvalBin = await compileProgram(algodClient, APPROVAL_SOURCE);
    const clearBin = await compileProgram(algodClient, CLEAR_SOURCE);

    console.log("📤 Deploying Application...");
    const onComplete = algosdk.OnApplicationComplete.NoOpOC;
    const params = await algodClient.getTransactionParams().do();

    // Schema - Reduced to fit in 10 ALGO
    const localInts = 8;
    const localBytes = 2;
    const globalInts = 10;
    const globalBytes = 5;

    console.log("Debug: Creating Transaction with:");
    console.log("From Type:", typeof account.addr);

    const isValid = algosdk.isValidAddress(account.addr.toString());
    console.log("Is Valid Address:", isValid);
    console.log("From String:", account.addr.toString());

    // JSON.stringify bigints
    console.log("SuggestedParams:", JSON.stringify(params, (key, value) =>
        typeof value === 'bigint' ? value.toString() : value
    ));
    console.log("Approval Length:", approvalBin.length);
    console.log("Clear Length:", clearBin.length);

    // Use makeApplicationCreateTxnFromObject with sender
    const txn = algosdk.makeApplicationCreateTxnFromObject({
        sender: String(account.addr),
        suggestedParams: params,
        onComplete: onComplete,
        approvalProgram: approvalBin,
        clearProgram: clearBin,
        numLocalInts: localInts,
        numLocalByteSlices: localBytes,
        numGlobalInts: globalInts,
        numGlobalByteSlices: globalBytes,
        appArgs: [algosdk.encodeUint64(1000000)], // 1 ALGO weekly
        extraPages: 0 // Try 0 pages first
    });

    const signedTxn = txn.signTxn(account.sk);
    const sendResult = await algodClient.sendRawTransaction(signedTxn).do();
    console.log("Send Result:", JSON.stringify(sendResult));
    const txId = sendResult.txid || sendResult.txId || sendResult.txID || sendResult.id;
    console.log("TxID resolved:", txId);
    console.log("Waiting for confirmation...");

    const result = await algosdk.waitForConfirmation(algodClient, txId, 10);
    const appId = result['application-index'];

    console.log("\\n" + "=".repeat(60));
    console.log(`🎉 DEPLOYMENT SUCCESSFUL!`);
    console.log(`📋 APP ID: ${appId}`);
    console.log("=".repeat(60));

    // Save to file
    const configData = {
        appId: appId,
        deployerAddress: account.addr,
        deployerMnemonic: mnemonic,
        deployedAt: new Date().toISOString()
    };

    fs.writeFileSync('rosca_config.json', JSON.stringify(configData, null, 2));
    console.log("\\n💾 Configuration saved to rosca_config.json");
}

// main().catch(console.error);
main().catch(err => {
    console.error(err);
    fs.writeFileSync('deploy_error.json', JSON.stringify(err, Object.getOwnPropertyNames(err), 2));
});
