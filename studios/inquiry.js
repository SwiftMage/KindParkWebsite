const inquiry = document.querySelector('#inquiry');
const statusMessage = document.querySelector('#status');
const manual = document.querySelector('#manual');

inquiry.addEventListener('input', (event) => {
    event.target.setCustomValidity('');
    statusMessage.textContent = '';
    manual.hidden = true;
});

inquiry.addEventListener('submit', async (event) => {
    event.preventDefault();
    const data = new FormData(inquiry);
    if (data.get('website')) return;

    for (const field of inquiry.querySelectorAll('[required]')) {
        if (!field.value.trim()) {
            field.setCustomValidity('Please enter a value.');
            field.reportValidity();
            return;
        }
    }

    // Only the visitor's email app can send the message. No form data is posted.
    const recipient = 'hello@kindpark.app';
    const project = data.get('project');
    const subject = 'Kind Park Studios quote request - ' + project;
    const body = [
        'Hi Evan,',
        '',
        'I’d like a free quote for my project.',
        '',
        'Name: ' + data.get('name').trim(),
        'Email: ' + data.get('email'),
        'Project type: ' + project,
        'Estimated budget (USD): ' + data.get('budget'),
        'Desired timeline: ' + data.get('timeline').trim(),
        '',
        'Project description:',
        data.get('description').trim()
    ].join('\n');

    if (event.submitter?.value === 'copy') {
        const draft = 'To: ' + recipient + '\nSubject: ' + subject + '\n\n' + body;
        try {
            await navigator.clipboard.writeText(draft);
            statusMessage.textContent = 'Draft copied. Paste the address, subject and message into your email app.';
        } catch {
            manual.hidden = false;
            const text = manual.querySelector('textarea');
            text.value = draft;
            text.focus();
            text.select();
            statusMessage.textContent = 'Select and copy the draft below.';
        }
        return;
    }

    statusMessage.textContent = 'Send the draft in your email app. If it didn’t open, use “Copy email details” and email ' + recipient + '.';
    window.location.href = 'mailto:' + recipient + '?subject=' + encodeURIComponent(subject)
        + '&body=' + encodeURIComponent(body.replace(/\n/g, '\r\n'));
});

// Keep the direct email link usable if the script fails to load.
inquiry.hidden = false;
