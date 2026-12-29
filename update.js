
(() => {
    function startUpdate() {
        const panel = document.createElement('div');

        panel.style.cssText = [
            'position:fixed',
            'top:10px',
            'right:10px',
            'z-index:2147483647',
            'max-width:90%',
            'padding:12px 16px',
            'background:#171717',
            'color:white',
            'border:2px solid #777',
            'border-radius:8px',
            'font:14px Arial',
            'white-space:pre-wrap',
            'overflow-wrap:anywhere'
        ].join(';');

        panel.textContent = 'Обновление дат: запуск...';
        document.body.appendChild(panel);

        const path = decodeURIComponent(location.pathname)
            .replace(/^\/+|\/+$/g, '');

        if (!path) {
            panel.textContent = 'Ошибка: имя файла не определено';
            return;
        }

        const file = /\.html?$/i.test(path)
            ? path
            : path + '.html';

        panel.textContent =
            'Обновление дат\nФайл: ' + file +
            '\nОжидание ответа WordPress...';

        fetch('https://mini-tv.kesug.com/wp-json/github-auto/v1/update', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded'
            },
            body: new URLSearchParams({ file: file }),
            cache: 'no-store'
        })
        .then(async response => {
            const result = await response.text();

            let data;
            try {
                data = JSON.parse(result);
            } catch {
                data = null;
            }

            if (!response.ok || !data || data.success !== true) {
                panel.style.borderColor = '#d9534f';
                panel.textContent =
                    'ОШИБКА ОБНОВЛЕНИЯ\nHTTP: ' +
                    response.status + '\n' + result;
                return;
            }

            panel.style.borderColor = '#20a060';
            panel.textContent =
                'ДАТЫ УСПЕШНО ОБНОВЛЕНЫ\n' +
                'Файл: ' + data.file + '\n' +
                'Время: ' + data.updated_time + '\n' +
                'GitHub HTTP: ' + data.github_status + '\n' +
                'endDate: ' + data.endDate;
        })
        .catch(error => {
            panel.style.borderColor = '#d9534f';
            panel.textContent =
                'ОШИБКА СОЕДИНЕНИЯ\n' +
                error.name + ': ' + error.message;
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', startUpdate);
    } else {
        startUpdate();
    }
})();
