
(() => {
    alert('UPDATE.JS ЗАПУСТИЛСЯ');

    const path = decodeURIComponent(window.location.pathname)
        .replace(/^\/+|\/+$/g, '');

    alert('Путь страницы: ' + path);

    if (!path) {
        alert('Имя файла не определено');
        return;
    }

    const file = /\.html?$/i.test(path)
        ? path
        : path + '.html';

    alert('Файл для обновления: ' + file);
})();
