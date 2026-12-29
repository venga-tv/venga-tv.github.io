
(() => {
    const path = decodeURIComponent(window.location.pathname)
        .replace(/^\/+|\/+$/g, '');

    if (!path) return;

    // Определяем имя HTML-файла
    const file = /\.html?$/i.test(path)
        ? path
        : path + '.html';

    // Отправляем запрос WordPress
    fetch('https://mini-tv.kesug.com/wp-json/github-auto/v1/update', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ file })
    })
    .then(response => response.json())
    .then(data => console.log('Date update:', data))
    .catch(error => console.error('Update error:', error));
})();
