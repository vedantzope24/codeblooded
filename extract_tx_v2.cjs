const fs = require('fs');

try {
    const content = fs.readFileSync('deploy_fix_txid.txt', 'utf16le');

    // Print line with "Send Result:"
    const lines = content.split(/\r?\n/);
    for (const line of lines) {
        if (line.includes("Send Result:")) {
            console.log("LINE found.");
            fs.writeFileSync('tx_debug_line.txt', line);
        }
    }

    // Try utf8
    content = buffer.toString('utf8');
    match = content.match(/"txid":"([A-Z0-9]+)"/i);
    if (match) {
        console.log(match[1]);
        fs.writeFileSync('tx_id.txt', match[1]);
        process.exit(0);
    }

    console.log("NOT_FOUND");
} catch (e) {
    console.error(e);
}
