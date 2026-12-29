const { existsSync } = require('node:fs');
const { spawnSync } = require('node:child_process');
const path = require('node:path');

const backendDir = path.resolve(__dirname, '../../backend');
const pythonPath = process.platform === 'win32'
    ? path.join(backendDir, 'venv', 'Scripts', 'python.exe')
    : path.join(backendDir, 'venv', 'bin', 'python');

if (!existsSync(pythonPath)) {
    console.error(`Python virtual environment not found at ${pythonPath}. Create it and install backend/requirements.txt first.`);
    process.exit(1);
}

const result = spawnSync(
    pythonPath,
    ['-m', 'PyInstaller', '--noconfirm', 'build.spec'],
    { cwd: backendDir, stdio: 'inherit' },
);

if (result.error) {
    throw result.error;
}

process.exit(result.status === null ? 1 : result.status);
