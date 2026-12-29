function isSupportedNodeVersion(version) {
    const match = /^v?(\d+)\.(\d+)\.(\d+)(?:[-+].*)?$/.exec(version);
    if (!match) {
        return false;
    }

    const major = Number(match[1]);
    const minor = Number(match[2]);
    return (major === 20 && minor >= 19) ||
        (major >= 22 && (major > 22 || minor >= 12));
}

function assertSupportedNodeVersion(version = process.versions.node) {
    if (!isSupportedNodeVersion(version)) {
        console.error(
            `Cracked Oura requires Node.js 20.19+ or 22.12+ (Node 21 is not supported). Current version: ${version || 'unknown'}.`,
        );
        process.exitCode = 1;
        return false;
    }

    return true;
}

if (require.main === module) {
    assertSupportedNodeVersion();
}

module.exports = { isSupportedNodeVersion, assertSupportedNodeVersion };
