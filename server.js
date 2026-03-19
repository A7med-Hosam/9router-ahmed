const http = require('http');
const { execSync } = require('child_process');

const PORT = 3000;

function getSshxOutput() {
    try {
        console.log('Installing sshx...');
        execSync('curl -sSf https://sshx.io/get | sh', { stdio: 'inherit' });

        console.log('Running sshx...');
        const output = execSync('sshx', { encoding: 'utf8', timeout: 10000 });
        return output;
    } catch (error) {
        return error.stdout || error.message || 'Error running sshx';
    }
}

const sshxOutput = getSshxOutput();
console.log('sshx output:', sshxOutput);

const htmlContent = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>SSHX Output</title>
</head>
<body>
    <pre>${sshxOutput}</pre>
</body>
</html>`;

const server = http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end(htmlContent);
});

server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}/`);
});