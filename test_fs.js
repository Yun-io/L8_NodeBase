const fm = require('./file_manager');
const path = require('path');

async function test() {
    console.log('--- Тест файловой системы ---');
    const testFile = 'test_noise.txt';
    
    // 1. Создаем файл с "шумом"
    const text = "HELL0 W0RLD! 123 This IS A T3ST.";
    await fm.writeToFile(testFile, text);
    console.log('Создан файл:', await fm.readFromFile(testFile));

    // 2. Убираем шум
    await fm.removeNoise(testFile);
    console.log('После очистки:', await fm.readFromFile(testFile));

    // 3. Список файлов проекта
    console.log('\nФайлы в проекте:');
    const files = await fm.getProjectFiles(__dirname);
    console.log(files.map(f => path.basename(f))); // Выводим только имена
    
    // 4. Удаляем тест
    await fm.deleteFile(testFile);
    console.log('\nТестовый файл удален.');
}

test();