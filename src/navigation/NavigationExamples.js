import { NavigationService, NavigationHelpers, NavigationParams } from './NavigationService';
import Routing from './Routing';

export const exampleBasicNavigation = () => {
  NavigationService.navigate('LoginPassword');
  NavigationService.push('LoginPassword');
  NavigationService.replace('LoginPassword');
  NavigationService.goBack();
  NavigationService.pop(2);
  NavigationService.popToTop();
};

export const exampleSpecializedNavigation = () => {
  NavigationHelpers.goToLogin();
  NavigationHelpers.goToRegister();
  NavigationHelpers.goToCart();
  NavigationHelpers.goToCheckout();
  NavigationHelpers.goToMyAccount();
  NavigationHelpers.goToProduct(NavigationParams.product('123', { name: 'Product Name' }));
  NavigationHelpers.goToSearch(NavigationParams.search('pizza', { category: 'food' }));
};

export const exampleNavigationWithParams = () => {
  NavigationHelpers.goToProduct({
    productId: '123',
    productData: { name: 'Product Name', price: 10.99 }
  });
  
  NavigationHelpers.goToCategories({
    categoryId: '456',
    categoryData: { name: 'Food Category' }
  });
  
  NavigationHelpers.goToOrders({
    orderId: '789',
    orderData: { status: 'pending' }
  });
  
  NavigationHelpers.goToSearch({
    query: 'pizza',
    filters: { category: 'food', price: '10-20' }
  });
};
export const exampleComplexNavigation = () => {
  NavigationHelpers.goToCart();
  NavigationHelpers.goToCheckout();
  NavigationService.goBack();
  NavigationService.pop(2);
};

export const exampleResetNavigation = () => {
  NavigationService.reset([
    { name: 'MainTabs' }
  ]);
  
  NavigationService.reset([
    { name: 'Login' }
  ]);
  
  NavigationService.reset([
    { name: 'MainTabs' },
    { name: 'Cart' }
  ], 1);
};

export const ButtonExample = () => {
  const handleLoginPress = () => {
    NavigationHelpers.goToLogin();
  };
  
  const handleCartPress = () => {
    NavigationHelpers.goToCart();
  };
  
  const handleProductPress = (productId) => {
    NavigationHelpers.goToProduct({
      productId,
      productData: { /* данные продукта */ }
    });
  };
  
  return {
    handleLoginPress,
    handleCartPress,
    handleProductPress
  };
};

export const exampleLoginActions = () => {
  NavigationHelpers.goToLoginPassword();
};

export const exampleCartActions = () => {
  NavigationHelpers.goToCheckout();
};

export const exampleNavManager = () => {
  NavigationService.goBack();
};
export const migrateOldNavigation = () => {
  console.log('Примеры миграции старых вызовов навигации');
};

export const exampleCurrentScene = () => {
  console.log('Для получения текущего экрана используйте useRoute hook в компонентах');
};

export default {
  exampleBasicNavigation,
  exampleSpecializedNavigation,
  exampleNavigationWithParams,
  exampleComplexNavigation,
  exampleResetNavigation,
  ButtonExample,
  exampleLoginActions,
  exampleCartActions,
  exampleNavManager,
  migrateOldNavigation,
  exampleCurrentScene
}; 