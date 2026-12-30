(() => {
    const path = decodeURIComponent(location.pathname)
        .replace(/^\/+|\/+$/g, '');

    if (!path) return;

    const file = /\.html?$/i.test(path) ? path : path + '.html';

    fetch('https://mini-tv.kesug.com/wp-json/github-auto/v1/update', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded'
        },
        body: new URLSearchParams({ file }),
        cache: 'no-store'
    })
    .then(async response => {
        const result = await response.text();
        alert('WordPress: HTTP ' + response.status + '\n' + result);
    })
    .catch(error => {
        alert('Ошибка запроса: ' + error.message);
    });
})();
