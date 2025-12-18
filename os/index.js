const os = require('os');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../.env') });

function showOSInfo() {
    console.log('=== Информация о системе ===');
    console.log('Платформа:', os.platform());
    console.log('Свободная память:', (os.freemem() / 1024 / 1024).toFixed(2), 'MB');
    console.log('Главная папка:', os.homedir());
    console.log('Имя ПК:', os.hostname());
    console.log('Сетевые интерфейсы:', Object.keys(os.networkInterfaces()));
}

function hasEnoughMemory() {
    const totalMemGB = os.totalmem() / 1024 / 1024 / 1024; 
    const freeMemGB = os.freemem() / 1024 / 1024 / 1024;   
    
    console.log(`\nВсего памяти: ${totalMemGB.toFixed(1)} GB`);
    console.log(`Свободно памяти: ${freeMemGB.toFixed(1)} GB`);
    
    return freeMemGB > 4;
}

function run() {
    const mode = process.env.MODE;
    console.log(`Текущий режим (из .env): ${mode}`);

    if (mode === 'admin' || mode === 'user') { 
        showOSInfo();
        const check = hasEnoughMemory();
        console.log('Свободно больше 4 ГБ?', check);
    } else {
        console.log('Доступ ЗАПРЕЩЕН. Проверь .env');
    }
}

run();