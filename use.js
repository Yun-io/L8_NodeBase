const fetcher = require('./modules/fetcher');
const sorter = require('./modules/sorter');
const fileManager = require('./file_manager');
const path = require('path');

async function start() {
    console.log("1. Начинаем загрузку пользователей...");
    
    const url = 'https://jsonplaceholder.typicode.com/users';
    const result = await fetcher(url);

    if (result.error) {
        console.log("Ошибка:", result.error);
        return;
    }

    console.log("2. Данные загружены. Сортируем...");

    const names = result.data.map(user => user.name);
    const sortedNames = sorter(names);

    console.log("3. Создаем файлы...");

    const usersFolderPath = path.join(__dirname, 'users');
    
    await fileManager.createFolder(usersFolderPath);

    const namesText = sortedNames.join('\n'); // Имена с новой строки
    const emailsText = result.data.map(u => u.email).join('\n');

    await fileManager.writeToFile(path.join(usersFolderPath, 'names.txt'), namesText);
    await fileManager.writeToFile(path.join(usersFolderPath, 'emails.txt'), emailsText);

    console.log("ГОТОВО! Проверь, появилась ли папка 'users' слева.");
}

start();