// Runs once the HTML page has been loaded.
document.addEventListener('DOMContentLoaded', () => {
    console.log('Page loaded');
    loadJournalEntries();
    document.querySelector('#entry-form').addEventListener('submit', addJournalEntry);
});

// Request the journal entries and show as a list
async function loadJournalEntries() {
    const list = document.querySelector('#entries');
    try {
        const response = await fetch('/api/journalEntries');
        if (!response.ok) {
            throw new Error('Could not load the journal entries.');
        }

        const journalEntries = await response.json();
        list.innerHTML = '';
        for (const entry of journalEntries) {
            const item = document.createElement('li');
            item.textContent = `${entry.day} - ${entry.timeOfDay}: ${entry.mood} - ${entry.scale}/10`;
            list.append(item);
        }
    } catch (error) {
        console.error(error);
        list.textContent = 'Could not load the journal entries.';
    }
}

async function addJournalEntry(event) {
    event.preventDefault();

    const form = event.currentTarget;
    const message = document.querySelector('#form-message');
    const submitButton = form.querySelector('button[type="submit"]');
    const entry = Object.fromEntries(new FormData(form).entries());
    entry.scale = Number(entry.scale);
    message.textContent = '';
    submitButton.disabled = true;

    try {
        const response = await fetch('/api/journalEntries', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(entry),
        });
        const result = await response.json();
        if (!response.ok) {
            throw new Error(result.error || 'Could not add the journal entry.');
        }

        form.reset();
        message.textContent = 'Journal entry added.';
        await loadJournalEntries();
    } catch (error) {
        console.error(error);
        message.textContent = error instanceof Error ? error.message : 'Could not add the journal entry.';
    } finally {
        submitButton.disabled = false;
    }
}