async function loadJson() {
    const response = await fetch('https://raw.githubusercontent.com/pixelKc/Latter-Day-Launcher/refs/heads/main/version.json');
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    const apkUrl = data.apkUrl;
    var version_button = document.getElementById('download_button');
    version_button.href = apkUrl;
}
loadJson();

async function getMarkdownInstallationInstructions() {
    const response = await fetch('https://raw.githubusercontent.com/pixelKc/Latter-Day-Launcher/refs/heads/main/instructions.md');
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return response;
}