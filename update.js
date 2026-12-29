

(() => {
    const path = decodeURIComponent(location.pathname)
        .replace(/^\/+|\/+$/g, '');

    if (!path) return;

    const file = /\.html?$/i.test(path)
        ? path
        : path + '.html';

    fetch('https://mini-tv.kesug.com/wp-json/github-auto/v1/update', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded'
        },
        body: new URLSearchParams({ file })
    })
    .then(response => response.json())
    .then(data => {
        console.log('GitHub Auto Update:', data);
    })
    .catch(error => {
        console.error('GitHub Auto Update:', error);
    });
})();
(() => {
    const panel = document.createElement('div');

    Object.assign(panel.style, {
        position: 'fixed',
        top: '15px',
        left: '15px',
        right: '15px',
        zIndex: '2147483647',
        padding: '16px',
        background: '#171717',
        color: '#ffffff',
        border: '2px solid #777',
        borderRadius: '8px',
        font: '14px Arial',
        whiteSpace: 'pre-wrap',
        overflowWrap: 'anywhere',
        maxHeight: '60vh',
        overflowY: 'auto'
    });

    panel.textContent = 'GitHub Auto Update: запуск...';

    function show(message, success = false) {
        panel.style.borderColor = success ? '#20a060' : '#d9534f';
        panel.textContent = message;
    }

    function start() {
        document.documentElement.appendChild(panel);

        const path = decodeURIComponent(location.pathname)
            .replace(/^\/+|\/+$/g, '');

        if (!path) {
            show('ОШИБКА: не определено имя файла');
            return;
        }

        const file = /\.html?$/i.test(path)
            ? path
            : path + '.html';

        show('JavaScript работает.\nФайл: ' + file +
             '\nОтправка запроса в WordPress...');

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

            show(
                'ОТВЕТ WORDPRESS\n' +
                'HTTP: ' + response.status + '\n' +
                'Файл: ' + file + '\n\n' +
                result,
                response.ok
            );
        })
        .catch(error => {
            show(
                'ОШИБКА СОЕДИНЕНИЯ С WORDPRESS\n\n' +
                error.name + ': ' + error.message +
                '\n\nФайл: ' + file
            );
        });
    }

    if (document.documentElement) {
        start();
    } else {
        document.addEventListener('DOMContentLoaded', start);
    }
})();
