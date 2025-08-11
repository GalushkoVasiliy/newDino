import Types from './Types.js';

// Actions

// Managers

// Resources
import { strings } from 'resources/locales/i18n';
import Routing from '../../../Routing';

// Services
import {
  getWalletCardRestricts,
  getWalletCards,
  getWalletCardsWithRestrictions,
  getWalletCardTransactions,
  getWalletCardTypes,
  getWalletCheckoutInfo,
  getWalletOneTypeUserCards,
  getWalletUserCardTypes,
  postCartProductsRemove,
  postWalletApplyCardAmount,
  postWalletAssignCard,
  postWalletRemove,
  postWalletRemoveCardAmount,
} from '../../../services/api/API';
import Tags from 'services/api/Tags';

// Utils
import DialogManager from 'utils/managers/DialogManager';
import FormValidationManager from 'utils/managers/FormValidationManager';
import WalletManager from './managers/WalletManager';
import { NativeModules, Platform } from 'react-native';

export const apiGetCardTransactions =
  cardNumber => async (dispatch, useState) => {
    dispatch(setWalletState({ prop: 'isLoadingGetTransactions', value: true }));
    await dispatch(
      getWalletCardTransactions(
        cardNumber,
        (tag, response) => {
          if (__DEV__) console.log('apiGetWalletCardTypes - Error: ', response);
          dispatch({ type: Types.GET_WALLET_CARD_TRANSACTIONS_FAILED });
          dispatch(apiResponseError(tag, response));
        },
        (tag, response) => {
          if (__DEV__)
            console.log('apiGetWalletCardTypes - Success: ', response);
          dispatch({
            type: Types.GET_WALLET_CARD_TRANSACTIONS_SUCCESS,
            payload: { cardNumber: cardNumber, transactions: response.items },
          });
          // dispatch(apiResponseSuccess(tag, response));
        },
      ),
    );
    dispatch(
      setWalletState({ prop: 'isLoadingGetTransactions', value: false }),
    );
  };

export const apiGetCardTypes = () => async (dispatch, useState) => {
  dispatch(setWalletState({ prop: 'isLoadingGetCardTypes', value: true }));
  await dispatch(
    getWalletCardTypes(
      (tag, response) => {
        if (__DEV__) console.log('apiGetWalletCardTypes - Error: ', response);
        dispatch({ type: Types.GET_WALLET_CARD_TYPES_FAILED });
        dispatch(apiResponseError(tag, response));
      },
      (tag, response) => {
        if (__DEV__) console.log('apiGetWalletCardTypes - Success: ', response);
        dispatch({
          type: Types.GET_WALLET_CARD_TYPES_SUCCESS,
          payload: response,
        });
        // dispatch(apiResponseSuccess(tag, response));
      },
    ),
  );
  dispatch(setWalletState({ prop: 'isLoadingGetCardTypes', value: false }));
};

export const apiGetUserCardTypes = () => async (dispatch, useState) => {
  dispatch(setWalletState({ prop: 'isLoadingGetUserCardTypes', value: true }));
  await dispatch(
    getWalletUserCardTypes(
      (tag, response) => {
        if (__DEV__) console.log('apiGetWalletCardTypes - Error: ', response);
        dispatch({ type: Types.GET_WALLET_USER_CARD_TYPES_FAILED });
        dispatch(apiResponseError(tag, response));
      },
      (tag, response) => {
        if (__DEV__) console.log('apiGetWalletCardTypes - Success: ', response);
        dispatch({
          type: Types.GET_WALLET_USER_CARD_TYPES_SUCCESS,
          payload: response,
        });
        // dispatch(apiResponseSuccess(tag, response));
      },
    ),
  );
  dispatch(setWalletState({ prop: 'isLoadingGetUserCardTypes', value: false }));
};

export const apiGetWalletCardRestricts =
  cardNumber => async (dispatch, useState) => {
    dispatch(
      setWalletState({ prop: 'isLoadingGetCardRestricts', value: true }),
    );
    await dispatch(
      getWalletCardRestricts(
        cardNumber,
        (tag, response) => {
          if (__DEV__)
            console.log('apiGetWalletCardRestricts - Error: ', response);
          dispatch(apiResponseError(tag, response));
        },
        (tag, response) => {
          if (__DEV__)
            console.log('apiGetWalletCardRestricts - Success: ', response);

          DialogManager.singleAlertOneButton(
            strings('wallet.usageRestrictions'),
            response[0],
            () => {},
          );
        },
      ),
    );
    dispatch(
      setWalletState({ prop: 'isLoadingGetCardRestricts', value: false }),
    );
  };

export const apiGetWalletCards = () => async (dispatch, useState) => {
  dispatch(setWalletState({ prop: 'isLoadingGetCards', value: true }));
  await dispatch(
    getWalletCards(
      (tag, response) => {
        if (__DEV__) console.log('apiGetWalletCards - Error: ', response);
        dispatch(apiResponseError(tag, response));
      },
      (tag, response) => {
        if (__DEV__) console.log('apiGetWalletCards - Success: ', response);
        dispatch({
          type: Types.GET_WALLET_CARDS_SUCCESS,
          payload: response,
        });
      },
    ),
  );
  dispatch(setWalletState({ prop: 'isLoadingGetCards', value: false }));
};

export const apiGetWalletCardsWithRestrictions =
  () => async (dispatch, useState) => {
    dispatch(
      setWalletState({
        prop: 'isLoadingGetCardsWithRestrictions',
        value: true,
      }),
    );
    await dispatch(
      getWalletCardsWithRestrictions(
        (tag, response) => {
          if (__DEV__)
            console.log(
              'apiGetWalletCardsWithRestrictions - Error: ',
              response,
            );
          dispatch(apiResponseError(tag, response));
        },
        (tag, response) => {
          if (__DEV__)
            console.log(
              'apiGetWalletCardsWithRestrictions - Success: ',
              response,
            );
          dispatch({
            type: Types.GET_WALLET_CARDS_WITH_RESTRICTIONS_SUCCESS,
            payload: response,
          });
        },
      ),
    );
    dispatch(
      setWalletState({
        prop: 'isLoadingGetCardsWithRestrictions',
        value: false,
      }),
    );
  };

export const apiGetWalletCheckoutInfo = () => async (dispatch, useState) => {
  dispatch(setWalletState({ prop: 'isLoadingGetCheckoutInfo', value: true }));
  await dispatch(
    getWalletCheckoutInfo(
      (tag, response) => {
        if (__DEV__) console.log('apiGetCheckoutInfo - Error: ', response);
        dispatch(apiResponseError(tag, response));
      },
      (tag, response) => {
        if (__DEV__) console.log('apiGetCheckoutInfo - Success: ', response);
        dispatch({
          type: Types.GET_WALLET_CHECKOUT_INFO_SUCCESS,
          payload: response,
        });
      },
    ),
  );
  dispatch(setWalletState({ prop: 'isLoadingGetCheckoutInfo', value: false }));
};

export const apiGetOneTypeUserCards = () => async (dispatch, useState) => {
  dispatch(
    setWalletState({ prop: 'isLoadingGetOneTypeUserCards', value: true }),
  );
  await dispatch(
    getWalletOneTypeUserCards(
      (tag, response) => {
        if (__DEV__)
          console.log('apiGetWalletOneTypeUserCards - Error: ', response);
        dispatch({ type: Types.GET_WALLET_ONE_TYPE_USER_CARDS_FAILED });
        dispatch(apiResponseError(tag, response));
      },
      async (tag, response) => {
        if (__DEV__)
          console.log('apiGetWalletOneTypeUserCards - Success: ', response);
        dispatch({
          type: Types.GET_WALLET_ONE_TYPE_USER_CARDS_SUCCESS,
          payload: response,
        });

        if (response.items && response.items.length === 0) {
          await dispatch(apiGetUserCardTypes());
          return Routing.popTo(Routing.myAccountWallet);
        }
      },
    ),
  );
  dispatch(
    setWalletState({ prop: 'isLoadingGetOneTypeUserCards', value: false }),
  );
};

export const apiPostCardResponseSuccess =
  (tag, response, callBack, props) => async (dispatch, getState) => {
    const { code, message } = response;

    if (code === '-1' && message) {
      DialogManager.singleAlert(message);
      return;
    }

    if (tag === Tags.POST_WALLET_CARD_ASSIGN) {
      const { isDinoBP } = getState().WalletReducer;

      if (isDinoBP) {
        const { InAppReview } = NativeModules;
        const { appAndroidRating, appIosRating } = getState().AppReducer;

        if (
          (Platform.OS === 'android' && appAndroidRating) ||
          (Platform.OS === 'ios' && appIosRating)
        ) {
          InAppReview.rate((response, error) => {
            console.log('response', response);
            console.log('error', error);
          });
        }
      }

      Routing.route(Routing.myAccountWalletAddCardSuccess);
    }

    if (tag === Tags.POST_WALLET_REMOVE) {
      if (code === '0' && message) {
        DialogManager.singleAlert(message);
      }
      dispatch(apiGetOneTypeUserCards());
    }

    if (tag === Tags.POST_WALLET_APPLY_CARD_AMOUNT) {
      await dispatch(apiGetWalletCheckoutInfo());
      Routing.popTo(Routing.myAccountWalletAssignCardList);
      dispatch(
        setWalletState({ prop: 'isLoadingPostApplyCardAmount', value: false }),
      );
    }

    if (tag === Tags.POST_WALLET_REMOVE_CARD_AMOUNT) {
      if (code === '0' && message) {
        DialogManager.singleAlert(message);
      }
      await dispatch(apiGetWalletCheckoutInfo());
      Routing.popTo(Routing.myAccountWalletAssignCardList);
    }

    if (tag === Tags.POST_CART_PRODUCTS_REMOVE && message) {
      await dispatch(apiGetWalletCardsWithRestrictions());
      await dispatch(apiGetWalletCheckoutInfo());
      await callBack();

      const { cart } = getState().CartReducer;
      const routingAction = () =>
        cart.items.length > 0 ? Routing.pop() : Routing.popTo(Routing.cart);
      dispatch(
        setWalletState({ prop: 'isLoadingPostRemoveProducts', value: false }),
      );
      return DialogManager.singleAlertOneButton('', message, () =>
        routingAction(),
      );
    }
  };

export const apiPostWalletRemove =
  (props, cardNumber) => async (dispatch, useState) => {
    dispatch(setWalletState({ prop: 'isLoadingPostDelete', value: true }));
    await dispatch(
      postWalletRemove(
        props,
        cardNumber,
        (tag, response) => {
          if (__DEV__) console.log('apiGetWalletCardTypes - Error: ', response);
          dispatch({ type: Types.POST_WALLET_REMOVE_FAILED });
          dispatch(apiResponseError(tag, response));
        },
        (tag, response) => {
          if (__DEV__)
            console.log('apiGetWalletCardTypes - Success: ', response);
          dispatch({
            type: Types.POST_WALLET_REMOVE_SUCCESS,
          });
          dispatch(apiPostCardResponseSuccess(tag, response, null, props));
        },
      ),
    );
    dispatch(setWalletState({ prop: 'isLoadingPostDelete', value: false }));
  };

export const apiPostWalletApplyCardAmount =
  cardDetails => async (dispatch, useState) => {
    const { cardAmountToApply } = useState().WalletReducer;
    const { cardId, cardNumber, isDiscount } = cardDetails;

    const cardAmountToApplyFormatted = cardAmountToApply.replace(',', '.');
    const cardsToApplyData = [
      {
        card_type_id: cardId,
        card_number: cardNumber,
        amount_to_apply: cardAmountToApplyFormatted,
      },
    ];

    // --- 1. Validate form
    if (!isDiscount) {
      const error = await FormValidationManager.formWalletApplyAmount({
        cardAmountToApply,
      });
      if (error !== null) {
        return dispatch({
          type: Types.POST_WALLET_APPLY_CARD_AMOUNT_FAILED,
          payload: error,
        });
      }
      dispatch(setWalletState({ prop: 'error', value: [] }));
    }

    // -- 2. Request
    dispatch(
      setWalletState({ prop: 'isLoadingPostApplyCardAmount', value: true }),
    );
    await dispatch(
      postWalletApplyCardAmount(
        cardsToApplyData,
        (tag, response) => {
          if (__DEV__)
            console.log('apiPostApplyCardAmount - Error: ', response);
          dispatch({ type: Types.POST_WALLET_APPLY_CARD_AMOUNT_FAILED });
          dispatch(apiResponseError(tag, response));
        },
        (tag, response) => {
          if (__DEV__)
            console.log('apiPostApplyCardAmount - Success: ', response);
          dispatch({
            type: Types.POST_WALLET_APPLY_CARD_AMOUNT_SUCCESS,
            payload: response,
          });

          dispatch(apiPostCardResponseSuccess(tag, response));
        },
      ),
    );
  };

export const apiPostWalletRemoveCardAmount =
  cardDetails => async (dispatch, useState) => {
    const { cardAmountToApply } = useState().WalletReducer;
    const { cardId, cardNumber } = cardDetails;

    const cardsToApplyData = [
      {
        card_type_id: cardId,
        card_number: cardNumber,
        amount_to_apply: cardAmountToApply,
      },
    ];

    dispatch(
      setWalletState({ prop: 'isLoadingPostRemoveCardAmount', value: true }),
    );
    await dispatch(
      postWalletRemoveCardAmount(
        cardsToApplyData,
        (tag, response) => {
          if (__DEV__)
            console.log('apiPostRemoveCardAmount - Error: ', response);
          dispatch({ type: Types.POST_WALLET_REMOVE_CARD_AMOUNT_FAILED });
          dispatch(apiResponseError(tag, response));
        },
        (tag, response) => {
          if (__DEV__)
            console.log('apiPostRemoveCardAmount - Success: ', response);
          dispatch({
            type: Types.POST_WALLET_REMOVE_CARD_AMOUNT_SUCCESS,
            payload: response,
          });

          dispatch(apiPostCardResponseSuccess(tag, response));
        },
      ),
    );
    dispatch(
      setWalletState({ prop: 'isLoadingPostRemoveCardAmount', value: false }),
    );
  };

export const apiPostWalletAssignCard = () => async (dispatch, useState) => {
  const { cardNumber, password, cardTypesData, cardType } =
    useState().WalletReducer;

  const cartType = WalletManager.getCardTypesDataByCode(
    cardTypesData,
    cardType,
  );
  const pinRequired = WalletManager.getPinRequired(cartType);

  // --- 1. Validate form
  const error = await FormValidationManager.formAddWalletCard({
    cardNumber,
    password,
    pinRequired,
  });
  if (error !== null) {
    return dispatch({
      type: Types.POST_WALLET_ASSIGN_CARD_FAILED,
      payload: error,
    });
  }
  dispatch(setWalletState({ prop: 'error', value: [] }));

  // -- 2. Request
  dispatch(setWalletState({ prop: 'isLoadingPostAssignCard', value: true }));
  await dispatch(
    postWalletAssignCard(
      (tag, response) => {
        if (__DEV__) console.log('apiPostAssignCard - Error: ', response);
        dispatch({ type: Types.POST_WALLET_ASSIGN_CARD_FAILED });
        dispatch(apiResponseError(tag, response));
      },
      (tag, response) => {
        if (__DEV__) console.log('apiPostAssignCard - Success: ', response);
        dispatch({
          type: Types.POST_WALLET_ASSIGN_CARD_SUCCESS,
          payload: response,
        });

        dispatch(apiPostCardResponseSuccess(tag, response));
      },
    ),
  );
  dispatch(setWalletState({ prop: 'isLoadingPostAssignCard', value: false }));
};

export const apiPostRemoveProducts =
  getCartItems => async (dispatch, useState) => {
    const { restrictedProductsData } = useState().WalletReducer;
    const productsIdData = restrictedProductsData.map(
      product => product.quote_item_id,
    );

    dispatch(
      setWalletState({ prop: 'isLoadingPostRemoveProducts', value: true }),
    );
    await dispatch(
      postCartProductsRemove(
        null,
        productsIdData,
        (tag, response) => {
          if (__DEV__) console.log('apiPostRemoveProducts - Error: ', response);
          dispatch({ type: Types.POST_WALLET_REMOVE_FAILED });
          dispatch(apiResponseError(tag, response));
          dispatch(
            setWalletState({
              prop: 'isLoadingPostRemoveProducts',
              value: false,
            }),
          );
        },
        async (tag, response) => {
          if (__DEV__)
            console.log('apiPostRemoveProducts - Success: ', response);
          dispatch({
            type: Types.POST_WALLET_REMOVE_SUCCESS,
          });
          await dispatch(
            apiPostCardResponseSuccess(tag, response, getCartItems),
          );
          dispatch(
            setWalletState({
              prop: 'isLoadingPostRemoveProducts',
              value: false,
            }),
          );
        },
      ),
    );
    //* This action now occurs in success/error methods to make last visual loading
    // dispatch(setWalletState({ prop: 'isLoadingPostRemoveProducts', value: false }));
  };

export const apiResponseError = (tag, response) => async dispatch => {
  const { code, message, status, value } = response;

  if (status && (status === 401 || status === 500)) return;

  let msg = strings('error.server400');
  switch (tag) {
    case Tags.GET_WALLET_CARD_TYPES:
      if (
        code !== null &&
        code !== undefined &&
        code === '-1' &&
        message.length > 0
      ) {
        msg = message;
      }
      DialogManager.singleAlert(msg);
      break;

    case Tags.GET_WALLET_CARDS:
      if (
        code !== null &&
        code !== undefined &&
        code === '-1' &&
        message.length > 0
      ) {
        msg = message;
      }
      DialogManager.singleAlert(msg);
      break;

    case Tags.POST_WALLET_APPLY_CARD_AMOUNT:
      dispatch(
        setWalletState({ prop: 'isLoadingPostApplyCardAmount', value: false }),
      );
      if (
        code !== null &&
        code !== undefined &&
        code === '-300' &&
        message.length > 0 &&
        response &&
        response.card_restrictions
      ) {
        await dispatch(
          setWalletState({
            prop: 'restrictedProductsData',
            value: response.card_restrictions[0].restrictions,
          }),
        );
        return Routing.route(Routing.myAccountWalletItemRestrictions);
      }
      if (
        code !== null &&
        code !== undefined &&
        code === '-1' &&
        message.length > 0
      ) {
        msg = message;
      }
      DialogManager.singleAlert(msg);
      break;
  }
};

export const clearWalletData = () => ({
  type: Types.CLEAR_WALLET_DATA,
});

export const clearWalletCheckoutData = () => ({
  type: Types.CLEAR_WALLET_CHECKOUT_DATA,
});

export const clearWalletCardType = () => ({
  type: Types.CLEAR_DATA_CARD_TYPE,
});

export const clearWalletFormData = () => ({
  type: Types.CLEAR_FORM_DATA,
});

export const setWalletState = ({ prop, value }) => ({
  type: Types.SET_WALLET_STATE,
  payload: { prop, value },
});
