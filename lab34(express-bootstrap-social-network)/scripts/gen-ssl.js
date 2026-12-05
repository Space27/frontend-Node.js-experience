const {execFileSync} = require('child_process');
const fs = require('fs');
const path = require('path');

const sslDir = path.join(__dirname, '..', 'bin', 'ssl');
const keyPath = path.join(sslDir, 'server.key');
const certPath = path.join(sslDir, 'server.csr');

fs.mkdirSync(sslDir, {recursive: true});

try {
    execFileSync(
        'openssl',
        [
            'req',
            '-x509',
            '-newkey',
            'rsa:2048',
            '-nodes',
            '-keyout',
            keyPath,
            '-out',
            certPath,
            '-days',
            '365',
            '-subj',
            '/CN=localhost',
        ],
        {stdio: 'inherit'}
    );
    console.log(`Generated self-signed SSL certificates in ${sslDir}`);
} catch (error) {
    if (error.code === 'ENOENT') {
        console.error('OpenSSL is not installed or not available in PATH.');
    } else {
        console.error('Failed to generate SSL certificates:', error.message);
    }
    process.exit(1);
}
