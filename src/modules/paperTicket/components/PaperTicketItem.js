import React from 'react';
import {FlatList, Image, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
// Resources
import {getAsset} from 'resources/assets/assets';
import {Texts} from 'resources/styles/Texts';
import Color from 'resources/values/Color';
import {Style} from 'resources/styles';
import {strings} from '../../../resources/locales/i18n';
import PaperTicketManager from '../PaperTicketManager';
import PaperTicketPaymentDetails from "./PaperTicketPaymentDetails";

const PaperTicketItem = (props) => {
  const { items, itemCount, grandTotal, exchangeAmount, paymentMethods, subtotal, discountAmount } = props;

  let toReturn = parseFloat(grandTotal.replace(',', '.')) + parseFloat(exchangeAmount.replace(',', '.'));
  toReturn = toReturn.toFixed(2).replace('.', ',');

  return (
    <View style={styles.container}>

      {/* HEADER */}
      <View style={[styles.containerHeader, styles.containerBorder]}>
        <View style={styles.containerHalfView} >
          <Text style={[Texts.textNormalTicket]}>{strings('paperTicket.article').toUpperCase()}</Text>
        </View>

        <View style={styles.containerHalfView}>
          <Text style={[Texts.textNormalTicket, Texts.alignRight]}>{strings('paperTicket.amount').toUpperCase()}</Text>
        </View>
      </View>

      {/* ITEMS */}
      <FlatList
        data={items}
        extraData={props}
        numColumns={1}
        keyExtractor={ (item, index) => index.toString() }
        renderItem={ ({ item, index }) => renderItemsShop(item) }
      />


      {/* TOTAL ITEMS */}
      <View style={[styles.containerHeader, styles.containerBorder]}>
        <View style={ styles.containerAllView} >
          <Text style={[Texts.textNormalTicket]}>{strings('paperTicket.totalQty')} {itemCount}</Text>
        </View>
      </View>

      {/* SUBTOTAL */}
      {discountAmount.substring(0, 4) === "0,00"
        ? <View/>
        : <View style={[{paddingTop: Style.PADDING}]}>
          <View style={[styles.containerRow, {flex: 1, alignItems: 'center'}]}>
            <View style={{flex: 0.75}}>
              <Text style={[Texts.textNormalTicket, Texts.alignRight]}>
                {strings('paperTicket.subtotal').toUpperCase()}
              </Text>
            </View>

            <View style={{flex: 0.25}}>
              <Text style={[Texts.textNormalTicket, Texts.alignRight]}>
                {subtotal}
              </Text>
            </View>
          </View>

          {/* DISCOUNT */}

          <View style={[styles.containerRow, {flex: 1, alignItems: 'center'}]}>
            <View style={{flex: 0.75}}>
              <Text style={[Texts.textNormalTicket, Texts.alignRight]}>
                {strings('paperTicket.discount').toUpperCase()}
              </Text>
            </View>

            <View style={{flex: 0.25}}>
              <Text style={[Texts.textNormalTicket, Texts.alignRight]}>
                - {discountAmount}
              </Text>
            </View>
          </View>
        </View>
      }


      {/* TOTAL PRICE */}
      <View style={[{paddingTop: Style.PADDING, paddingBottom: Style.PADDING}]}>

        <View style={[styles.containerRow, { flex: 1, alignItems: 'center'}]} >
          <View style={{flex: 0.75}}>
            <Text style={[Texts.textNormalTicket, Texts.alignRight, {fontSize: Style.FONT_SIZE_TITLE}]}>
              {strings('paperTicket.grandTotal').toUpperCase()}
            </Text>
          </View>

          <View style={{flex: 0.25}}>
            <Text style={[Texts.textNormalTicket, Texts.alignRight]}>
              {grandTotal}
            </Text>
          </View>
        </View>

        {parseFloat(exchangeAmount) !== 0 ?

          <View style={[styles.containerRow, { flex: 1, alignItems: 'center'}]} >
            <View style={{flex: 0.75}}>
              <Text style={[Texts.textNormalTicket, Texts.alignRight, {fontSize: Style.FONT_SIZE_TITLE}]}>
                {strings('paperTicket.totalDelivered').toUpperCase()}
              </Text>
            </View>

          <View style={[styles.containerBorder, {flex: 0.25}]}>
            <Text style={[Texts.textNormalTicket, Texts.alignRight]}>
              {toReturn}
            </Text>
          </View>
        </View>
          :
        <View/>}

        {parseFloat(exchangeAmount) !== 0 ?

          <View style={[styles.containerRow, {flex: 1, alignItems: 'center'}]}>
            <View style={{flex: 0.75}}>
              <Text style={[Texts.textNormalTicket, Texts.alignRight, {fontSize: Style.FONT_SIZE_TITLE}]}>
                {strings('paperTicket.toReturn').toUpperCase()}
              </Text>
            </View>

            <View style={{flex: 0.25}}>
              <Text style={[Texts.textNormalTicket, Texts.alignRight]}>
                {exchangeAmount}
              </Text>
            </View>
          </View>
          :
          <View/>
        }

      </View>

      <View style={[styles.containerBorder] } >
        <Text style={[Texts.textNormalTicket]}>{strings('paperTicket.detailsPayment')}</Text>
      </View>

      {/* ITEMS */}
      <FlatList
        data={paymentMethods}
        extraData={props}
        numColumns={1}
        keyExtractor={ (item, index) => index.toString() }
        renderItem={ ({ item, index }) => renderItemsPayment(item) }
      />

    </View>
  )
};

const renderItemsShop = (item) => {
  const name      = PaperTicketManager.getItemName(item);
  const qty      = PaperTicketManager.getItemQty(item);
  const price    = PaperTicketManager.getItemPrice(item);
  const rowTotal = PaperTicketManager.getItemRowTotal(item);

  return(
  <View style={[styles.containerRow]}>
  <View style={{flex:0.85}} >
  <Text numberOfLines={1} style={[Texts.textNormalTicket]}>{name}</Text>
  {parseFloat(qty) !== 1 ?
    <Text style={[Texts.textNormalTicket, {paddingLeft: Style.PADDING}]}>{qty} {strings('paperTicket.x')} {price}</Text>
    :
    <View/>
  }
  </View>

  <View style={{flex:0.15, alignItems: "flex-end", justifyContent: "flex-end"}}>
  <Text style={[Texts.textNormalTicket, Texts.alignRight]}>{rowTotal}</Text>
  </View>
  </View>
  )
};

const renderItemsPayment  = (item) => {
  const description = PaperTicketManager.getItemDescription(item);
  const amount      = PaperTicketManager.getItemAmount(item);
  const paymentDetailTextBase64 = PaperTicketManager.getExtraDetails(item);
  const paymentDetailText = decodeURIComponent(escape(atob(paymentDetailTextBase64).trim()));


  return(
    <>
    <View style={[{flexDirection: 'row',}]}>
      <View style={[{ flex: 1, alignItems: 'center', flexDirection: 'row',}]} >
        <View style={{flex: 0.75}}>
          <Text style={[Texts.textNormalTicket, Texts.alignRight]}>{description}</Text>
        </View>

        <View style={{flex: 0.25}}>
          <Text style={[Texts.textNormalTicket,  Texts.alignRight]}>{amount}</Text>
        </View>

      </View>
    </View>
    <View style={{ marginTop: 0, marginLeft:0, paddingLeft:0, marginBottom: 0, paddingBottom: 0, }}>
      <PaperTicketPaymentDetails name={paymentDetailText}/>
    </View>
  </>
  )
};

const styles = StyleSheet.create({
  container:{
    padding: Style.PADDING,
    paddingTop: 0,
    paddingBottom: 0,
  },
  containerAllView:{
    flex: 1
  },
  containerHalfView:{
    flex: 0.5
  },
  containerHeader: {
    marginTop: Style.PADDING_LESS5,
    flexDirection: 'row',
  },
  containerRow: {
    flexDirection: 'row',
  },
  containerBorder: {
    borderBottomWidth: 1,
    borderBottomColor: Color.grayBorderLineHeader
  },

});

export default PaperTicketItem
