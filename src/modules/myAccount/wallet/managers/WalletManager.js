import Routing from '../../../../Routing'
import { strings } from "../../../../resources/locales/i18n";


export default class WalletManager {

  static getAcceptTermsRequired = (data) => {
    return data && data.accept_terms_required ?
      data.accept_terms_required : false
  }

  static getAppliedCards = (data) => {
    return data && data.applied_cards ?
      data.applied_cards : ''
  }

  static getAvailableBalance = (data) => {
    let totalBalance = ''
    if (data && data.length > 0) {
      const dataMappedToNum = data.map(card => +card.balance_amount)
      totalBalance = dataMappedToNum.reduce((prev, current) => prev + current)
    }
    return totalBalance
  }

  static getCard = (data) => {
    return data && data.card ?
      data.card : ''
  }

  static getCardAmount = (data) => {
    let formattedAmount = '';
    if (data && data.balance_amount) {
      const amount = parseFloat(data.balance_amount).toFixed(2)
      formattedAmount = amount.replace('.', ',') + '€'
    }
    return formattedAmount
  };

  static getCardAmountFormatted = (data) => {
    return data && data.amount_formatted ?
      data.amount_formatted : '';
  };

  static getCardAppliedAmount(cardNumber, appliedCards, format) {
    let cardAppliedAmount = ''
    if (cardNumber && appliedCards) {
      const filteredArray = appliedCards.filter(item => item.card.number === cardNumber).map(item => format ? item.amount_formatted : item.amount);
      cardAppliedAmount = filteredArray[0];
    }

    return cardAppliedAmount
  }

  static getCardCode = (data) => {
    return data && data.code ?
      data.code : '';
  };

  static getCardDescription = (data) => {
    return data && data.card_type && data.card_type.description ?
      data.card_type.description : ''
  };

  static getCardId = (data) => {
    return data && data.id ?
      data.id : '';
  };

  static getCardName = (data) => {
    return data && data.name ?
      data.name : '';
  };

  static getCardNumber = (data) => {
    return data && data.number ?
      data.number : '';
  };

  static getCardShowBalance = (data) => {
    return data && data.show_balance ?
      data.show_balance : false;
  };

  static getCardProductRestrictions = (data, cardNumber) => {
    let productRestrictionsData = '';
    if (data && data.length > 0) {
      productRestrictionsData = data.filter(card => card.card_number === cardNumber).map(card => card.restrictions)[0]
    }
    return productRestrictionsData && productRestrictionsData.length > 0 ? productRestrictionsData : '';
  };

  static getCardQrFilename = (data) => {
    return data && data.qr_filename ?
      data.qr_filename : '';
  };

  static getCardTypesDataByCode = (cardTypesData, cardCode) => {
    let card = {}

    cardTypesData.map((item) => {
      if (item.code === cardCode) {
        card = item
      }
    })

    return card
  }
  static getCardTypesDataById = (cardTypesData, cardId) => {
    let card = {}

    cardTypesData.map((item) => {
      if (item.id === cardId) {
        card = item
      }
    })

    return card
  }

  static getCardTypeId = (data) => {
    return data && data.card_type && data.card_type.id ?
      data.card_type.id : '';
  };

  static getCardTypeImage = (data) => {
    return data && data.card_type && data.card_type.image ?
      data.card_type.image : '';
  };

  static getCardTypeIsDinoBP = (data) => {
    return data && data.card_type && data.card_type.is_dinobp ?
      data.card_type.is_dinobp : false;
  };

  static getCardTypeIsDiscount = (data) => {
    return data && data.card_type && data.card_type.is_discount ?
      data.card_type.is_discount : false;
  };


  static getCardTypeName = (data) => {
    return data && data.card_type && data.card_type.name ?
      data.card_type.name : '';
  };

  static getCardNumber = (data) => {
    return data && data.number ?
      data.number : '';
  };

  static getCartImageId = (data) => {
    return data && data.image
  }

  static getCartName = (data) => {
    return data && data.name ?
      data.name : ''
  }

  static getCartQty = (data) => {
    return data && data.qty ?
      Math.round(+data.qty).toString() + ' uds' : ''
  }

  static getCartTotalPriceProduct = (data) => {
    return data && data.row_total ?
      data.row_total : ''
  }

  static getTotalPaymentFormatted = (data) => {
    return data && data.total_payment_formatted ?
      data.total_payment_formatted : ''
  }

  static getWalletGrandTotalEnabled = (data) => {
    return data && data.wallet_grand_total_enabled ?
      data.wallet_grand_total_enabled : ''
  }

  static getWalletGrandTotalFormatted = (data) => {
    return data && data.wallet_grand_total_formatted ?
      data.wallet_grand_total_formatted : ''
  }

  static getHasRestrict = (data) => {
    return data && data.has_restrict ? data.has_restrict : false
  }

  static getHelpBanner = (data) => {
    return data && data.help_banner ? data.help_banner : ''
  }

  static getHelpText = (data) => {
    return data && data.help_text ? data.help_text : ''
  }

  static getImageUrl = (data) => {
    return data && data.image ?
      data.image : '';
  };

  static getIfIsDinoBP = (data) => {
    return data && data.is_dinobp ?
      data.is_dinobp : false;
  };

  static getImageUrlFromItem = (data) => {
    return data && data.image_url ?
      data.image_url : '';
  };

  static getLegalText = (data) => {
    return data && data.legal_text ? data.legal_text : false
  }

  static getPinRequired = (data) => {
    return data && data.pin_required ? data.pin_required : false
  }

  static getShowMovements = (data) => {
    return data && data.show_movements ? data.show_movements : false
  }

  static getRestrictedProductsInfo = (cart, restrictedProductsData) => {
    const cartList = cart && cart.items && cart.items.length > 0 ? cart.items : []
    const itemIdData = restrictedProductsData.map(product => product.quote_item_id)
    let resultData = [];

    if (cartList.length === 0) {
      return;
    }

    itemIdData.forEach(id => {
      let foundProduct = cartList.find(product => product.item_id === id)
      if (foundProduct) { resultData.push(foundProduct) }
    });

    return resultData
  }

  static getTransactionAmount = (data) => {
    let amount = ''
    if (data && data.input_amount !== "0") {
      amount = `+${data.input_amount.replace('.', ',')}€`
    }
    if (data && data.output_amount !== "0") {
      amount = `-${data.output_amount.replace('.', ',')}€`
    }

    return data && amount
  }

  static getTransactionConcept = (data) => {
    return data && data.concept ? data.concept : ''
  }

  static getTransactionDate = (data) => {
    return data && data.datetime ? data.datetime : ''
  }
}
