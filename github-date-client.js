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

        const file = decodeURIComponent(location.pathname)
            .replace(/^\/+|\/+$/g, '');

        const htmlFile = /\.html?$/i.test(file)
            ? file
            : file + '.html';

        if (!file) {
            panel.textContent = 'ОШИБКА: имя HTML-файла не определено';
            return;
        }

        panel.textContent =
            'Отправка задачи в GitHub Actions\nФайл: ' + htmlFile;

        fetch(
            'https://api.github.com/repos/venga-tv/venga-tv.github.io/actions/workflows/github-date-task.yml/dispatches',
            {
                method: 'POST',
                headers: {
                    'Accept': 'application/vnd.github+json',
                    'Content-Type': 'application/json',
                    'Authorization': 'Bearer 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',
                    'X-GitHub-Api-Version': '2022-11-28'
                },
                body: JSON.stringify({
                    ref: 'main',
                    inputs: {
                        file: htmlFile
                    }
                }),
                cache: 'no-store'
            }
        )
        .then(async response => {
            const result = await response.text();

            if (response.status === 204) {
                panel.style.borderColor = '#20a060';
                panel.textContent =
                    'ЗАДАЧА ПРИНЯТА GITHUB ACTIONS\n' +
                    'Файл: ' + htmlFile;
                return;
            }

            panel.style.borderColor = '#d9534f';

            let details = result;

            try {
                const data = JSON.parse(result);
                details = JSON.stringify(data, null, 2);
            } catch (_) {}

            panel.textContent =
                'GITHUB ОТКЛОНИЛ ЗАПРОС\n' +
                'HTTP: ' + response.status + '\n' +
                'Файл: ' + htmlFile + '\n\n' +
                details;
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
```
