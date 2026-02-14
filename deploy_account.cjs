const algosdk = require('algosdk');
const fs = require('fs');

try {
    const account = algosdk.generateAccount();
    const mnemonic = algosdk.secretKeyToMnemonic(account.sk);

    console.log("Account Address:", account.addr);

    const data = {
        addr: account.addr,
        mnemonic: mnemonic
    };

    fs.writeFileSync('deployer_credentials.json', JSON.stringify(data, null, 2));
    console.log("Credentials saved to deployer_credentials.json");

} catch (e) {
    console.error("Error generating account:", e);
}
