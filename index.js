async function getMarkdownInstallationInstructions() {
    const response = await fetch('https://raw.githubusercontent.com/pixelKc/Latter-Day-Launcher/refs/heads/main/instructions.md');
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return response;
}
async function getOtherMarkdownInstallationInstructions(instructions) {
    const response = await fetch(`https://raw.githubusercontent.com/pixelKc/Latter-Day-Launcher/refs/heads/main/other_instructions/${instructions}.md`);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return response;
}