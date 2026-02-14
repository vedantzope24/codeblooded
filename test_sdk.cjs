try {
    const algosdk = require('algosdk');
    console.log("AlgoSDK Loaded Successfully");
    console.log("Version:", require('algosdk/package.json').version); // Try to get version from pkg
} catch (e) {
    console.error("Failed to load algosdk:", e);
}
