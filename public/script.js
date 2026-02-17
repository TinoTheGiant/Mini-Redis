
const commandInput = document.getElementById('command-input');
const outputDiv = document.getElementById('output');

// Stats Elements
const cmdCountEl = document.getElementById('cmd-count');
const uptimeEl = document.getElementById('uptime-val');
const keysEl = document.getElementById('keys-val');
const memEl = document.getElementById('mem-val');

// Poll stats every second
async function updateStats() {
    try {
        const response = await fetch('/stats');
        const data = await response.json();
        
        cmdCountEl.textContent = data.commandsProcessed.toLocaleString();
        uptimeEl.textContent = formatUptime(data.uptime);
        keysEl.textContent = data.keyCount.toLocaleString();
        memEl.textContent = (data.memory / 1024 / 1024).toFixed(2) + ' MB';
    } catch (err) {
        console.error('Failed to fetch stats:', err);
    }
}

function formatUptime(seconds) {
    if (seconds < 60) return `${seconds}s`;
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}m ${secs}s`;
}

setInterval(updateStats, 1000);
updateStats(); // Initial call

// Command Handling
commandInput.addEventListener('keydown', async (e) => {
    if (e.key === 'Enter') {
        const command = commandInput.value.trim();
        if (!command) return;

        appendLog(`${command}`, 'command');
        commandInput.value = '';

        if (command.toUpperCase() === 'CLEAR') {
            outputDiv.innerHTML = '';
            return;
        }

        try {
            const response = await fetch('/cmd', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ command })
            });

            const data = await response.json();
            
            if (data.error) {
                appendLog(data.error, 'error');
            } else {
                appendLog(formatResult(data.result), 'result');
                updateStats(); // Update stats immediately after command
            }
        } catch (err) {
            appendLog(`Error: ${err.message}`, 'error');
        }
    }
});

function appendLog(text, type) {
    const div = document.createElement('div');
    div.className = `log-line ${type}`;
    div.textContent = text;
    outputDiv.appendChild(div);
    outputDiv.scrollTop = outputDiv.scrollHeight;
}

function formatResult(result) {
    if (result === null) return '(nil)';
    if (result === 'OK') return 'OK';
    if (typeof result === 'object') return JSON.stringify(result, null, 2);
    return result.toString();
}
