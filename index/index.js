const fs = require('fs').promises;
const path = require('path');

async function createStructure() {
    try {
        const baseFolder = path.join(__dirname, 'baseFolder');
        await fs.mkdir(baseFolder, { recursive: true });
        console.log(`${baseFolder} -> ПАПКА`);

        for (let i = 1; i <= 5; i++) {
            const subFolderName = `folder_${i}`;
            const subFolderPath = path.join(baseFolder, subFolderName);
            await fs.mkdir(subFolderPath, { recursive: true });
            console.log(`${subFolderPath} -> ПАПКА`);

            for (let j = 1; j <= 5; j++) {
                const fileName = `file_${j}.txt`;
                const filePath = path.join(subFolderPath, fileName);
                await fs.writeFile(filePath, '');
                console.log(`${filePath} -> ФАЙЛ`);
            }
        }
        console.log('\nСтруктуру успішно створено!');

    }catch (error) {
        console.error('Сталася помилка при створенні структури:', error);
    }
}
createStructure();