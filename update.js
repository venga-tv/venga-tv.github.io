(() => {
    const path = decodeURIComponent(location.pathname)
        .replace(/^\/+|\/+$/g, '');

    if (!path) return;

    const file = /\.html?$/i.test(path)
        ? path
        : path + '.html';

    alert('Отправляю в WordPress: ' + file);

    fetch('https://mini-tv.kesug.com/wp-json/github-auto/v1/update', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded'
        },
        body: new URLSearchParams({ file })
    })
    .then(async response => {
        const result = await response.text();
        alert('WordPress HTTP ' + response.status + '\n' + result);
    })
    .catch(error => {
        alert('Ошибка соединения с WordPress: ' + error.message);
    });
})();
