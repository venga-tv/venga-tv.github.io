```javascript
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

        document.body.appendChild(panel);

        const path = decodeURIComponent(location.pathname)
            .replace(/^\/+|\/+$/g, '');

        const file = /\.html?$/i.test(path)
            ? path
            : path + '.html';

        if (!path) {
            panel.textContent = 'ОШИБКА: имя HTML-файла не определено';
            return;
        }

        panel.textContent =
            'Отправка запроса в WordPress\n' +
            'Файл: ' + file;

        fetch(
            'https://mini-tv.kesug.com/wp-json/github-auto/v1/update',
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded'
                },
                body: new URLSearchParams({
                    file: file
                }),
                cache: 'no-store'
            }
        )
        .then(async response => {
            const result = await response.text();

            let data;

            try {
                data = JSON.parse(result);
            } catch (_) {
                throw new Error(
                    'WordPress вернул некорректный ответ:\n' + result
                );
            }

            if (!response.ok || data.success !== true) {
                throw new Error(
                    'HTTP: ' + response.status + '\n' +
                    JSON.stringify(data, null, 2)
                );
            }

            panel.style.borderColor = '#20a060';
            panel.textContent =
                'ДАТЫ ОБНОВЛЕНЫ\n' +
                'Файл: ' + data.file + '\n' +
                'Время: ' + data.updated_time + '\n' +
                'GitHub HTTP: ' + data.github_status + '\n' +
                'endDate: ' + data.endDate;
        })
        .catch(error => {
            panel.style.borderColor = '#d9534f';
            panel.textContent =
                'ОШИБКА ОБНОВЛЕНИЯ\n' +
                error.message;
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', startUpdate);
    } else {
        startUpdate();
    }
})();
```
