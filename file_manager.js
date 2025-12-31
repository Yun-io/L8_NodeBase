const fs = require('fs/promises');
const path = require('path');

async function writeToFile(filePath, data) 
{
    await fs.writeFile(filePath, data);
}

async function readFromFile(filePath) 
{
    try 
    {
        const data = await fs.readFile(filePath, 'utf-8');
        return data;
    }
    catch (err) 
    {
        console.error('Ошибка чтения:', err.message);
        return null;
    }
}

async function updateFile(filePath, newData) 
{
    await writeToFile(filePath, newData);
}

async function clearFile(filePath) 
{
    await fs.writeFile(filePath, '');
}

async function deleteFile(filePath) 
{
    try 
    {
        await fs.unlink(filePath);
    } 
    catch (err) {}
}

async function removeNoise(filePath) 
{
    const content = await readFromFile(filePath);
    if (!content) {return;}
    let newContent = content.replace(/[0-9]/g, '').toLowerCase();
    await writeToFile(filePath, newContent);
    console.log('Шум удален');
}

async function copyFile(src, dest) 
{
    await fs.copyFile(src, dest);
}

async function createFolder(folderPath) 
{
    await fs.mkdir(folderPath, { recursive: true });
}

async function deleteFolder(folderPath) 
{
    await fs.rm(folderPath, { recursive: true, force: true });
}

async function getProjectFiles(dir) 
{
    let results = [];
    const list = await fs.readdir(dir, { withFileTypes: true });
    for (const file of list) 
    {
        const fullPath = path.join(dir, file.name);
        if (fullPath.includes('node_modules') || fullPath.includes('.git')) { continue; }
        if (file.isDirectory())
        {
            results = results.concat(await getProjectFiles(fullPath));
        }
        else 
        {
            results.push(fullPath);
        }
    }
    return results;
}

module.exports = 
{
    writeToFile,
    readFromFile,
    updateFile,
    clearFile,
    deleteFile,
    removeNoise,
    copyFile,
    createFolder,
    deleteFolder,
    getProjectFiles
};