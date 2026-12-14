// Runs once the HTML page has been loaded.
document.addEventListener('DOMContentLoaded', () => {
    console.log('Page loaded');
    loadJournalEntries();
});

// Request the journal entries and show as a list
async function loadJournalEntries() {
    const list = document.querySelector('#entries');
    try {
        const response = await fetch('/api/journalEntries');
        const journalEntries = await response.json();
        list.innerHTML = '';
        for (const entry of journalEntries) {
            const item = document.createElement('li');
            item.textContent = `${entry.day} - ${entry.timeOfDay}: ${entry.mood} - ${entry.scale}/10`;
            list.append(item);
        }
    } catch (error) {
        console.error(error);
        list.textContent = 'Could not load the journal entries.'
    }
}