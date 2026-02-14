const algosdk = require('algosdk');
try {
    const account = algosdk.generateAccount();
    console.log("Account generated:", JSON.stringify(account));
    console.log("Address:", account.addr);
} catch (e) {
    console.error(e);
}
