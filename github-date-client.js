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

        panel.textContent = 'Запуск GitHub Actions...';
        document.body.appendChild(panel);

        const file = decodeURIComponent(location.pathname)
            .replace(/^\/+|\/+$/g, '');

        const htmlFile = /\.html?$/i.test(file)
            ? file
            : file + '.html';

        if (!file) {
            panel.textContent = 'Ошибка: имя HTML-файла не определено';
            return;
        }

        panel.textContent =
            'Отправка задачи в GitHub Actions\n' +
            'Файл: ' + htmlFile;

        fetch('https://api.github.com/repos/venga-tv/venga-tv.github.io/actions/workflows/github-date-task.yml/dispatches', {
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
            })
        })
        .then(response => {
            if (response.status === 204) {
                panel.style.borderColor = '#20a060';
                panel.textContent =
                    'ЗАДАЧА ОТПРАВЛЕНА В GITHUB ACTIONS\n' +
                    'Файл: ' + htmlFile +
                    '\nОжидается выполнение workflow.';
            } else {
                return response.text().then(result => {
                    throw new Error(
                        'HTTP ' + response.status + '\n' + result
                    );
                });
            }
        })
        .catch(error => {
            panel.style.borderColor = '#d9534f';
            panel.textContent =
                'ОШИБКА ЗАПУСКА GITHUB ACTIONS\n' +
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
