const fs = require('fs');
const path = require('path');

// Функция для рекурсивного поиска всех .js файлов
function findJsFiles(dir, fileList = []) {
  const files = fs.readdirSync(dir);
  
  files.forEach(file => {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);
    
    if (stat.isDirectory() && !file.startsWith('.') && file !== 'node_modules') {
      findJsFiles(filePath, fileList);
    } else if (file.endsWith('.js')) {
      fileList.push(filePath);
    }
  });
  
  return fileList;
}

// Функция для удаления PropTypes из файла
function removePropTypesFromFile(filePath) {
  try {
    let content = fs.readFileSync(filePath, 'utf8');
    let modified = false;
    
    // Удаляем импорт PropTypes
    const importPropTypesRegex = /import\s+PropTypes\s+from\s+['"]prop-types['"];?\s*\n?/g;
    if (importPropTypesRegex.test(content)) {
      content = content.replace(importPropTypesRegex, '');
      modified = true;
    }
    
    // Удаляем блоки .propTypes
    const propTypesRegex = /(\w+)\.propTypes\s*=\s*\{[\s\S]*?\};?\s*\n?/g;
    if (propTypesRegex.test(content)) {
      content = content.replace(propTypesRegex, '');
      modified = true;
    }
    
    // Удаляем отдельные строки с .propTypes
    const singlePropTypesRegex = /^\s*\w+\.propTypes\s*=\s*\{[\s\S]*?\};?\s*$/gm;
    if (singlePropTypesRegex.test(content)) {
      content = content.replace(singlePropTypesRegex, '');
      modified = true;
    }
    
    if (modified) {
      fs.writeFileSync(filePath, content);
      console.log(`✅ Обработан: ${filePath}`);
      return true;
    }
    
    return false;
  } catch (error) {
    console.error(`❌ Ошибка при обработке ${filePath}:`, error.message);
    return false;
  }
}

// Основная функция
function main() {
  const srcDir = path.join(__dirname, 'src');
  
  if (!fs.existsSync(srcDir)) {
    console.error('❌ Директория src не найдена');
    return;
  }
  
  console.log('🔍 Поиск .js файлов...');
  const jsFiles = findJsFiles(srcDir);
  console.log(`📁 Найдено ${jsFiles.length} .js файлов`);
  
  let processedCount = 0;
  let modifiedCount = 0;
  
  jsFiles.forEach(filePath => {
    processedCount++;
    if (removePropTypesFromFile(filePath)) {
      modifiedCount++;
    }
  });
  
  console.log('\n📊 Результаты:');
  console.log(`📁 Обработано файлов: ${processedCount}`);
  console.log(`✏️  Изменено файлов: ${modifiedCount}`);
  console.log('🎉 Готово!');
}

main(); 