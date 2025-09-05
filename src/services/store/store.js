import { thunk } from 'redux-thunk';
import { createLogger } from 'redux-logger';
import { applyMiddleware, compose, createStore } from 'redux';
import { persistStore, persistReducer, createMigrate } from 'redux-persist';
import rootReducer from '../../reducers/rootReducer';
import AsyncStorage from '@react-native-async-storage/async-storage';

const migrations = {
  0: (state) => {
    return {
      ...state,
      ProductsListReducer: {
        ...state.ProductsListReducer,
        dataSearchHistory: [],
        searchRecommended: ''
      }
    }
  },
  1: (state) => {
    return {
      ...state,
      ListsReducer: {
        ...state.ListsReducer,
        isLoadingListSubscribe: false,
        optionDaySelected: "0",
        optionSubscribeSelect: "0"
      }
    }
  },
  2: (state) => {
    return {
      ...state,
      AppReducer: {
        ...state.AppReducer,
        showInitialOnboarding: true,
      }
    }
  },
  3: (state) => {
    return {
      ...state,
      AppReducer: {
        ...state.AppReducer,
        contactLegalUrl: '',
        registerLegalText: '',
        registerLegalUrl: '',
        rgpdInfo: null,

      },
      RegisterReducer: {
        checkBoxAnalysis: false,
      }
    }
  },
  4: (state) => {
    return {
      ...state,
      DinoTurnReducer: {
        ...state.DinoTurnReducer,
        dataDinoTurnPush: {},
      },
    }
  }
};

const config = {
  key: 'root',
  version: 4,
  storage: AsyncStorage,
  blacklist: ['DinoBPReducer', 'CheckoutReducer', 'TrackingDeliveryReducer', 'FastPassReducer', 'SopladeraReducer', 'CmsReducer'],
  migrate: createMigrate(migrations, { debug: true })
  // debug: true //to get useful logging
};

const reducers = persistReducer(config, rootReducer);

const composeEnhancers = compose; // <-- для RN

export default function configureStore() {
  const middleware = [thunk];
  
  if (__DEV__) {
    try {
      const logger = createLogger();
      middleware.push(logger);
    } catch (error) {
      console.warn('redux-logger not available:', error);
    }
  }
  
  const enhancers = [applyMiddleware(...middleware)];
  const initialState = {};

  const store = createStore(
    reducers,
    initialState,
    composeEnhancers(...enhancers)
  );
  let persistor = persistStore(store);

  return { persistor, store };
}
