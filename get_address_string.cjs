const algosdk = require('algosdk');
const fs = require('fs');

const data = JSON.parse(fs.readFileSync('deployer_credentials.json', 'utf8'));
const account = algosdk.mnemonicToSecretKey(data.mnemonic);
console.log("ADDRESS::" + account.addr);
