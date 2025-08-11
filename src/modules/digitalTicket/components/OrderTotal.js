import React from 'react';
import {FlatList, StyleSheet, Text, View} from 'react-native';
// Resources
import {strings} from 'resources/locales/i18n';
import {Style, Texts} from 'resources/styles';
import Color from 'resources/values/Color';
import PaperTicketManager from '../../paperTicket/PaperTicketManager';
import Utils from '../../../utils/Utils';


const OrderTotal = (props) => {
  const { discountAmount, grandTotal, shippingAmount, subTotal, paymentMethods } = props;

  return (
    <View>
      {/* Subtotal */}
      <View style={styles.containerSubtotal}>
        <View style={styles.containerTotalRow}>
          <Text style={ [Texts.textColorGray, styles.textRowTitle] }>
            {strings('label.subtotal')}
          </Text>
          <Text style={ [Texts.productPrice, Texts.textColorPrice, styles.textRowValue] }>
            {subTotal}
          </Text>
        </View>

        {discountAmount.substring(0,4) === "0,00"
          ? <View/>
          : <View style={styles.containerTotalRow}>
              <Text style={[Texts.textColorGray, styles.textRowTitle]}>
                {strings('label.discount')}
              </Text>
              <Text style={[Texts.productPrice, Texts.textColorPrice, styles.textRowValue]}>
                {discountAmount}
              </Text>
            </View>
        }

        {shippingAmount.substring(0,4) === "0,00"
          ? <View/>
          : <View style={styles.containerTotalRow}>
            <Text style={[Texts.textColorGray, styles.textRowTitle]}>
              {strings('label.shipping')}
            </Text>
            <Text style={[Texts.productPrice, Texts.textColorPrice, styles.textRowValue]}>
              {shippingAmount}
            </Text>
          </View>
        }
      </View>

      {/* Total */}
      <View style={styles.containerTotal}>
        <View style={styles.containerTotalRow}>
          <Text style={ [Texts.title, Texts.textColorPrimaryText, styles.textRowTitle] }>
            {strings('label.total')}
          </Text>
          <Text style={[Texts.productPrice, Texts.textColorPrice, styles.textRowValue] }>
            {grandTotal}
          </Text>
        </View>
      </View>

      <View style={styles.containerPayment}>
        <FlatList
          data={paymentMethods}
          keyExtractor={ (item, index) => index.toString() }
          renderItem={ ({ item }) => {
            return(
              <View style={styles.containerTotalRow}>
                <Text style={[Texts.textColorGray, styles.textRowTitle]}>
                  {Utils.stringCapitalized(PaperTicketManager.getItemDescription(item))}
                </Text>
                <Text style={[Texts.productPrice, Texts.textColorPrice, styles.textRowValue]}>
                  {PaperTicketManager.getItemAmount(item)}
                </Text>
              </View>
            )}
          }
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  containerSubtotal: {
    borderBottomWidth: 1,
    borderColor: Color.lightGrey,
    paddingTop: Style.PADDING,
    paddingBottom: Style.PADDING,
  },
  containerTotal: {
    paddingTop: Style.PADDING,
    paddingBottom: Style.PADDING,
  },
  containerTotalRow: {
    flexDirection: 'row',
  },
  containerPayment: {
    borderTopWidth: 1,
    borderColor: Color.lightGrey,
    paddingTop: Style.PADDING,
    paddingBottom: Style.PADDING,
  },
  textRowValue: {
    flex: 0.35,
    textAlign: 'right',
    padding: Style.PADDING_LESS2
  },
  textRowTitle: {
    flex: 0.65,
    fontSize: Style.FONT_SIZE,
    textAlign: 'right',
    padding: Style.PADDING_LESS2
  },
});

export default OrderTotal;
