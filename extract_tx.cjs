const fs = require('fs');

try {
    const content = fs.readFileSync('deploy_success_final.txt', 'utf16le');

    // Look for JSON pattern
    const match = content.match(/"txId":"([A-Z0-9]+)"/);

    if (match) {
        console.log("Found TxID:", match[1]);
        fs.writeFileSync('tx_id.txt', match[1]);
    } else {
        console.log("No TxID found in file.");
        // Try to find any 52 char string
        const match2 = content.match(/([A-Z0-9]{52})/);
        if (match2) {
            console.log("Found potential TxID:", match2[1]);
            fs.writeFileSync('tx_id.txt', match2[1]);
        }
    }
} catch (e) {
    console.error("Error:", e);
}
