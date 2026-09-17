

const textBlock = document.getElementById('text');
const authorBlock = document.getElementById('author');
const loadingBlock = document.getElementById('loading');
const btn = document.getElementById('btn');

btn.addEventListener('click', () => {

    btn.disabled = true;

    loadingBlock.style.color = '#0066cc';
    loadingBlock.textContent = 'Загрузка';

    textBlock.textContent = '';
    authorBlock.textContent = '';

    fetch('https://dummyjson.com/quotes/random')

        .then(response => {

            if (!response.ok) {
                throw new Error('Ошибка');
            }

            return response.json();
        })

        .then(data => {

            textBlock.textContent = '"' + data.quote + '"';
            authorBlock.textContent = '— ' + data.author;

        })

        .catch(error => {

            console.log(error);

            loadingBlock.style.color = 'red';
            loadingBlock.textContent =
                'Не удалось загрузить цитату.';

        })

        .finally(() => {

            loadingBlock.style.color = '';
            btn.disabled = false;

        });

});

