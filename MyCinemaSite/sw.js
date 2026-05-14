self.addEventListener('install', (event) => {
    console.log('Установка Service Worker...');
});

self.addEventListener('fetch', (event) => {
    // Просто пропускаем запросы через SW
});
