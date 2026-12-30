(() => {
    const path = decodeURIComponent(location.pathname)
        .replace(/^\/+|\/+$/g, '');

    if (!path) return;

    const file = /\.html?$/i.test(path)
        ? path
        : path + '.html';

    fetch('https://mini-tv.kesug.com/wp-json/github-auto/v1/update', {
        method: 'POST',
        mode: 'no-cors',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded'
        },
        body: new URLSearchParams({ file }),
        cache: 'no-store',
        keepalive: true
    }).catch(() => {});
})();
