async function loadDigest() {
    const content = document.getElementById('content');
    const params = new URLSearchParams(window.location.search);
    const date = params.get('date');
    const base = 'https://raw.githubusercontent.com/artabramov/open-source-daily/master';

    let path = `${base}/README.md`;

    if (date !== null) {
        if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
            content.textContent = 'Invalid date format.';
            return;
        }

        const [year, month] = date.split('-');

        path = `${base}/archive/${year}/${month}/${date}.md`;

        document.title = `Open Source Daily Digest — ${date}`;
    }

    try {
        const response = await fetch(path, {
            cache: 'no-cache'
        });

        if (response.status === 404) {
            content.textContent = 'Digest not found.';
            return;
        }

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }

        const markdown = await response.text();

        content.innerHTML = DOMPurify.sanitize(
            marked.parse(markdown)
        );

    } catch (error) {
        content.textContent = 'Unable to load the digest.';
    }
}

loadDigest();
