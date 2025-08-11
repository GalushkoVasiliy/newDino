#!/usr/bin/env node

/**
 * Скрипт для миграции старых вызовов Actions на новые функции навигации
 * Заменяет вызовы react-native-router-flux на React Navigation
 */

const fs = require('fs');
const path = require('path');
const glob = require('glob');

// Маппинг старых вызовов на новые
const navigationMappings = {
  // Базовые функции
  'Actions\\.push\\(([^)]+)\\)': 'NavigationService.push($1)',
  'Actions\\.navigate\\(([^)]+)\\)': 'NavigationService.navigate($1)',
  'Actions\\.replace\\(([^)]+)\\)': 'NavigationService.replace($1)',
  'Actions\\.pop\\(\\)': 'NavigationService.goBack()',
  'Actions\\.pop\\(([^)]+)\\)': 'NavigationService.pop($1)',
  'Actions\\.popToTop\\(\\)': 'NavigationService.popToTop()',
  'Actions\\.reset\\(([^)]+)\\)': 'NavigationService.reset($1)',
  'Actions\\.goBack\\(\\)': 'NavigationService.goBack()',
  
  // Специализированные функции для конкретных экранов
  'Actions\\.push\\(Routing\\.login\\)': 'NavigationHelpers.goToLogin()',
  'Actions\\.push\\(Routing\\.loginPassword\\)': 'NavigationHelpers.goToLoginPassword()',
  'Actions\\.push\\(Routing\\.register\\)': 'NavigationHelpers.goToRegister()',
  'Actions\\.push\\(Routing\\.rememberPassword\\)': 'NavigationHelpers.goToRememberPassword()',
  'Actions\\.push\\(Routing\\.rememberPasswordMessage\\)': 'NavigationHelpers.goToRememberPasswordMessage()',
  
  'Actions\\.push\\(Routing\\.home\\)': 'NavigationHelpers.goToHome()',
  'Actions\\.push\\(Routing\\.shop\\)': 'NavigationHelpers.goToShop()',
  'Actions\\.push\\(Routing\\.digitalTicket\\)': 'NavigationHelpers.goToDigitalTicket()',
  'Actions\\.push\\(Routing\\.orders\\)': 'NavigationHelpers.goToOrders()',
  
  'Actions\\.push\\(Routing\\.cart\\)': 'NavigationHelpers.goToCart()',
  'Actions\\.push\\(Routing\\.checkout\\)': 'NavigationHelpers.goToCheckout()',
  'Actions\\.push\\(Routing\\.listGifCar\\)': 'NavigationHelpers.goToListGiftCard()',
  
  'Actions\\.push\\(Routing\\.myAccount\\)': 'NavigationHelpers.goToMyAccount()',
  'Actions\\.push\\(Routing\\.myAccountUserLogged\\)': 'NavigationHelpers.goToMyAccountUserLogged()',
  
  'Actions\\.push\\(Routing\\.menuCategories\\)': 'NavigationHelpers.goToCategories()',
  'Actions\\.push\\(Routing\\.productDetail\\)': 'NavigationHelpers.goToProduct()',
  'Actions\\.push\\(Routing\\.productGallery\\)': 'NavigationHelpers.goToProductGallery()',
  'Actions\\.push\\(Routing\\.productsLists\\)': 'NavigationHelpers.goToProductsList()',
  'Actions\\.push\\(Routing\\.productsFilters\\)': 'NavigationHelpers.goToProductsFilters()',
  
  'Actions\\.push\\(Routing\\.search\\)': 'NavigationHelpers.goToSearch()',
  'Actions\\.push\\(Routing\\.scan\\)': 'NavigationHelpers.goToScan()',
  'Actions\\.push\\(Routing\\.scanRecent\\)': 'NavigationHelpers.goToScanRecent()',
  
  'Actions\\.push\\(Routing\\.contact\\)': 'NavigationHelpers.goToContact()',
  'Actions\\.push\\(Routing\\.contactSuccess\\)': 'NavigationHelpers.goToContactSuccess()',
  'Actions\\.push\\(Routing\\.news\\)': 'NavigationHelpers.goToNews()',
  'Actions\\.push\\(Routing\\.newsDetails\\)': 'NavigationHelpers.goToNewsDetails()',
  
  'Actions\\.push\\(Routing\\.recipes\\)': 'NavigationHelpers.goToRecipes()',
  'Actions\\.push\\(Routing\\.recipesDetails\\)': 'NavigationHelpers.goToRecipesDetails()',
  
  'Actions\\.push\\(Routing\\.rating\\)': 'NavigationHelpers.goToRating()',
  'Actions\\.push\\(Routing\\.ratingResult\\)': 'NavigationHelpers.goToRatingResult()',
  'Actions\\.push\\(Routing\\.ratingShowResult\\)': 'NavigationHelpers.goToRatingShowResult()',
  'Actions\\.push\\(Routing\\.ratingGallery\\)': 'NavigationHelpers.goToRatingGallery()',
  'Actions\\.push\\(Routing\\.ratingHomeService\\)': 'NavigationHelpers.goToRatingHomeService()',
  'Actions\\.push\\(Routing\\.ratingHomeServiceResult\\)': 'NavigationHelpers.goToRatingHomeServiceResult()',
  
  'Actions\\.push\\(Routing\\.fastPassAffluence\\)': 'NavigationHelpers.goToFastPassAffluence()',
  'Actions\\.push\\(Routing\\.fastPassQR\\)': 'NavigationHelpers.goToFastPassQR()',
  'Actions\\.push\\(Routing\\.fastPassReservation\\)': 'NavigationHelpers.goToFastPassReservation()',
  'Actions\\.push\\(Routing\\.fastPassShop\\)': 'NavigationHelpers.goToFastPassShop()',
  
  'Actions\\.push\\(Routing\\.dinoTurn\\)': 'NavigationHelpers.goToDinoTurn()',
  'Actions\\.push\\(Routing\\.dinoTurnFullView\\)': 'NavigationHelpers.goToDinoTurnFullView()',
  
  'Actions\\.push\\(Routing\\.digitalTicketDetail\\)': 'NavigationHelpers.goToDigitalTicketDetail()',
  
  'Actions\\.push\\(Routing\\.brochure\\)': 'NavigationHelpers.goToBrochure()',
  'Actions\\.push\\(Routing\\.brochureDetails\\)': 'NavigationHelpers.goToBrochureDetails()',
  
  'Actions\\.push\\(Routing\\.anniversary\\)': 'NavigationHelpers.goToAnniversary()',
  'Actions\\.push\\(Routing\\.anniversaryTerms\\)': 'NavigationHelpers.goToAnniversaryTerms()',
  
  'Actions\\.push\\(Routing\\.blackFriday\\)': 'NavigationHelpers.goToBlackFriday()',
  'Actions\\.push\\(Routing\\.blackFridayListShop\\)': 'NavigationHelpers.goToBlackFridayListShop()',
  
  'Actions\\.push\\(Routing\\.shopCheckout\\)': 'NavigationHelpers.goToShopCheckout()',
  'Actions\\.push\\(Routing\\.shopDetails\\)': 'NavigationHelpers.goToShopDetails()',
  'Actions\\.push\\(Routing\\.shopMap\\)': 'NavigationHelpers.goToShopMap()',
  'Actions\\.push\\(Routing\\.shopMapDetail\\)': 'NavigationHelpers.goToShopMapDetails()',
  'Actions\\.push\\(Routing\\.sponsored\\)': 'NavigationHelpers.goToSponsored()',
  
  'Actions\\.push\\(Routing\\.job\\)': 'NavigationHelpers.goToJob()',
  'Actions\\.push\\(Routing\\.moreInfo\\)': 'NavigationHelpers.goToMoreInfo()',
  'Actions\\.push\\(Routing\\.postalCode\\)': 'NavigationHelpers.goToPostalCode()',
  'Actions\\.push\\(Routing\\.scheduleReservation\\)': 'NavigationHelpers.goToScheduleReservation()',
  'Actions\\.push\\(Routing\\.orderTrackingDelivery\\)': 'NavigationHelpers.goToTrackingDelivery()',
  'Actions\\.push\\(Routing\\.mapsTrackingDelivery\\)': 'NavigationHelpers.goToMapDelivery()',
  'Actions\\.push\\(Routing\\.wifi\\)': 'NavigationHelpers.goToWifi()',
  'Actions\\.push\\(Routing\\.paperTicket\\)': 'NavigationHelpers.goToPaperTicket()',
  'Actions\\.push\\(Routing\\.codePin\\)': 'NavigationHelpers.goToCodePin()',
  'Actions\\.push\\(Routing\\.onBoardingDigitalTicket\\)': 'NavigationHelpers.goToOnBoardingDigitalTicket()',
  'Actions\\.push\\(Routing\\.onBoardingCoupons\\)': 'NavigationHelpers.goToOnBoardingCoupons()',
  'Actions\\.push\\(Routing\\.sustainabilityConsent\\)': 'NavigationHelpers.goToSustainabilityConsent()',
  'Actions\\.push\\(Routing\\.requestInvoice\\)': 'NavigationHelpers.goToRequestInvoice()',
  'Actions\\.push\\(Routing\\.requestInvoiceForm\\)': 'NavigationHelpers.goToRequestInvoiceDni()',
  'Actions\\.push\\(Routing\\.requestInvoiceResult\\)': 'NavigationHelpers.goToRequestInvoiceResult()',
  'Actions\\.push\\(Routing\\.lightBoxTrackingDelivery\\)': 'NavigationHelpers.goToLightBoxTrackingDelivery()',
  'Actions\\.push\\(Routing\\.cms\\)': 'NavigationHelpers.goToCms()',
  'Actions\\.push\\(Routing\\.notifications\\)': 'NavigationHelpers.goToNotifications()',
  'Actions\\.push\\(Routing\\.user\\)': 'NavigationHelpers.goToUser()',
  'Actions\\.push\\(Routing\\.appVersion\\)': 'NavigationHelpers.goToAppVersion()',
  'Actions\\.push\\(Routing\\.customerModalAlerts\\)': 'NavigationHelpers.goToModalAlerts()',
  
  // Drawer функции
  'Actions\\.drawerOpen\\(\\)': 'NavigationService.drawerOpen()',
  'Actions\\.drawerClose\\(\\)': 'NavigationService.drawerClose()',
  
  // Lightbox и Modal функции
  'Actions\\.lightbox\\(([^)]+)\\)': 'NavigationService.lightbox($1)',
  'Actions\\.modal\\(([^)]+)\\)': 'NavigationService.modal($1)',
  
  // Текущий экран
  'Actions\\.currentScene': '// TODO: Replace with useRoute hook or navigation state',
};

// Импорты для замены
const importReplacements = {
  // Удаляем старые импорты
  "import\\s+{\\s*Actions\\s*}\\s+from\\s+['\"]react-native-router-flux['\"];?": '',
  "import\\s+Actions\\s+from\\s+['\"]react-native-router-flux['\"];?": '',
  
  // Добавляем новые импорты (если их нет)
  '// Navigation imports': `// Navigation imports
import { NavigationService, NavigationHelpers } from '../navigation/NavigationService';`,
};

function processFile(filePath) {
  console.log(`Processing: ${filePath}`);
  
  let content = fs.readFileSync(filePath, 'utf8');
  let hasChanges = false;
  
  // Заменяем импорты
  for (const [pattern, replacement] of Object.entries(importReplacements)) {
    const regex = new RegExp(pattern, 'g');
    if (regex.test(content)) {
      content = content.replace(regex, replacement);
      hasChanges = true;
    }
  }
  
  // Заменяем вызовы навигации
  for (const [pattern, replacement] of Object.entries(navigationMappings)) {
    const regex = new RegExp(pattern, 'g');
    if (regex.test(content)) {
      content = content.replace(regex, replacement);
      hasChanges = true;
    }
  }
  
  // Если были изменения, записываем файл
  if (hasChanges) {
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`✓ Updated: ${filePath}`);
    return true;
  }
  
  return false;
}

function main() {
  const srcDir = path.join(__dirname, '..', 'src');
  
  // Находим все JavaScript файлы
  const files = glob.sync(path.join(srcDir, '**/*.js'), {
    ignore: [
      path.join(srcDir, 'navigation/**'), // Исключаем файлы навигации
      path.join(srcDir, '**/node_modules/**'),
      path.join(srcDir, '**/*.test.js'),
      path.join(srcDir, '**/*.spec.js'),
    ]
  });
  
  console.log(`Found ${files.length} files to process`);
  
  let updatedFiles = 0;
  
  for (const file of files) {
    if (processFile(file)) {
      updatedFiles++;
    }
  }
  
  console.log(`\nMigration completed!`);
  console.log(`Updated ${updatedFiles} files`);
  console.log(`\nNext steps:`);
  console.log(`1. Review the changes in the updated files`);
  console.log(`2. Test the navigation functionality`);
  console.log(`3. Update any remaining manual navigation calls`);
  console.log(`4. Remove the old react-native-router-flux dependency if no longer needed`);
}

if (require.main === module) {
  main();
}

module.exports = {
  processFile,
  navigationMappings,
  importReplacements
}; 