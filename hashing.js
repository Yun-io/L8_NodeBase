const bcrypt = require('bcrypt');

async function hashPasswords() {
    const passwords = Array(10).fill('SuperSecretPass'); 
    console.log('Начинаем шифрование 10 паролей');
    
    const startTotal = Date.now();

    const promises = passwords.map(async (pass, index) => 
    {
        const start = Date.now();
        await bcrypt.hash(pass, 10); 
        const end = Date.now();
        console.log(`Пароль ${index + 1}: ${(end - start) / 1000} сек.`);
    });

    await Promise.all(promises);
    
    const endTotal = Date.now();
    console.log(`\nОбщее время: ${(endTotal - startTotal) / 1000} сек.`);
}

hashPasswords();