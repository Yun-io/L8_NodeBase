const fm = require('./file_manager');
const path = require('path');

async function test() 
{
    console.log('Тест файловой системы');
    const testFile = 'test_noise.txt';
    
    const text = "HELL0 W0RLD!";
    await fm.writeToFile(testFile, text);
    console.log('Создан файл:', await fm.readFromFile(testFile));

    await fm.removeNoise(testFile);
    console.log('После очистки:', await fm.readFromFile(testFile));

    console.log('\nФайлы в проекте:');
    const files = await fm.getProjectFiles(__dirname);
    console.log(files.map(f => path.basename(f)));
    
    await fm.deleteFile(testFile);
    console.log('\nТестовый файл удален.');
}

test();