const fs = require('fs');

try {
    const buffer = fs.readFileSync('deploy_fix_txid.txt');
    // Convert buffer to string, replacing nulls or non-printables if needed, but utf16le is likely key
    let content = buffer.toString('utf16le');

    // Scan for 52-char alphanumeric sequences
    const regex = /[A-Z0-9]{52}/g;
    let match;
    const candidates = [];
    while ((match = regex.exec(content)) !== null) {
        candidates.push(match[0]);
    }

    // Also try utf8 just in case
    content = buffer.toString('utf8');
    while ((match = regex.exec(content)) !== null) {
        candidates.push(match[0]);
    }

    const output = candidates.join('\n');
    fs.writeFileSync('candidates.txt', output);
    console.log("Candidates saved to candidates.txt");
} catch (e) {
    console.error(e);
}
