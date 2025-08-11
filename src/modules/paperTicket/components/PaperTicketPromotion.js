import React from 'react';
import { FlatList, Image, StyleSheet, Text, View } from 'react-native';
// Resources
import { Texts } from 'resources/styles/Texts';
import Color from 'resources/values/Color';
import { Style } from 'resources/styles';
import { strings } from '../../../resources/locales/i18n';
import PaperTicketManager from '../PaperTicketManager';
import QRCode from 'react-native-qrcode-svg';

const PaperTicketPromotion = props => {
  const {
    bpText,
    documentText,
    promotions,
    image,
    qrAccessToken,
    specialText,
    obtainedPromotions,
  } = props;

  return (
    <View style={styles.container}>
      {promotions.length !== 0 ? promotion(promotions) : <View />}
      <View style={styles.containerCenter}>
        {specialText ? (
          <Text
            style={[
              Texts.textNormalTicket,
              Texts.alignCenter,
              { marginBottom: Style.PADDING2 },
            ]}>
            {specialText}
          </Text>
        ) : (
          <></>
        )}
        <Image
          source={{
            uri: image,
            headers: {
              Cookie: `hiperdino-auth = ${qrAccessToken}`,
              hdauth: `${qrAccessToken}`,
            },
          }}
          style={styles.imageQr}
        />
        <Text style={[Texts.textNormalTicket]}>{documentText}</Text>
      </View>

      <View style={[styles.containerCenter]}>
        <Text style={[Texts.textNormalTicket, Texts.alignCenter]}>
          {bpText}
        </Text>
      </View>

      {/**/}
      {obtainedPromotions.length !== 0 ? (
        <FlatList
          data={obtainedPromotions}
          extraData={obtainedPromotions}
          numColumns={1}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({ item }) => renderItemPromotion(item, true)}
        />
      ) : (
        <View />
      )}
    </View>
  );
};

const renderObtainedPromotions = promotion => {
  return (
    <View>
      {/* ITEMS */}
      <FlatList
        data={promotion}
        extraData={promotion}
        numColumns={1}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => renderItemPromotion(item)}
      />
    </View>
  );
};

const promotion = promotion => {
  return (
    <View>
      {/* PROMOTION */}
      <View style={[styles.containerHeader, styles.containerBorder]}>
        <Text style={[Texts.textNormalTicket]}>
          {strings('paperTicket.appliedPromotion').toUpperCase()}
        </Text>
      </View>

      {/* ITEMS */}
      <FlatList
        data={promotion}
        extraData={promotion}
        numColumns={1}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => renderItemPromotion(item)}
      />

      <View
        style={[
          styles.containerHeader,
          { paddingTop: Style.PADDING, paddingBottom: Style.PADDING_LESS5 },
        ]}>
        <View
          style={[styles.containerHeader, { flex: 1, alignItems: 'center' }]}>
          <View style={{ flex: 0.75 }}>
            <Text
              style={[
                Texts.textNormalTicket,
                Texts.alignRight,
                { fontSize: Style.FONT_SIZE_TITLE },
              ]}>
              {strings('paperTicket.totalPromotion').toUpperCase()}
            </Text>
          </View>

          <View style={{ flex: 0.25 }}>
            <Text style={[Texts.textNormalTicket, Texts.alignRight]}>
              {calculatePromotions(promotion)}
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
};

const calculatePromotions = promotions => {
  let totalPromotion = 0;
  promotions.map(item => {
    let amount = PaperTicketManager.getItemAmount(item);
    let amountFloat = amount.replace(',', '.');
    totalPromotion = totalPromotion + parseFloat(amountFloat);
  });

  return totalPromotion.toFixed(2).replace('.', ',');
};

const renderItemPromotion = (item, isObtainedPromotions) => {
  const description = PaperTicketManager.getItemDescription(item);
  const amount = PaperTicketManager.getItemAmount(item);

  if (isObtainedPromotions) {
    const separatorStart = '#QR#';
    const separatorEnd = '#/QR#';
    const start = description.indexOf(separatorStart);
    const end = description.indexOf(separatorEnd);

    if (start === -1 || end === -1) {
      return (
        <View style={{ flex: 0.1 }}>
          <Text style={[Texts.textNormalTicket, Texts.alignCenter]}>
            {description}
          </Text>
        </View>
      );
    }

    return (
      <View style={{ flex: 0.1, alignItems: 'center' }}>
        <Text style={[Texts.textNormalTicket, Texts.alignCenter]}>
          {description.substr(0, start)}
        </Text>

        <QRCode
          value={description.substr(
            start + separatorStart.length,
            end - start - separatorEnd.length,
          )}
          size={100}
        />
        <Text style={[Texts.textNormalTicket, Texts.alignCenter]}>
          {description.substr(end + separatorEnd.length, description.length)}
        </Text>
      </View>
    );
  }

  return (
    <View>
      {/* ITEM PROMOTION */}

      <View style={[styles.containerRow]}>
        <View style={{ flex: 0.9 }}>
          <Text style={[Texts.textNormalTicket]}>{description}</Text>
        </View>

        <View style={{ flex: 0.1 }}>
          <Text style={[Texts.textNormalTicket, Texts.alignRight]}>
            {amount}
          </Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: Style.PADDING,
    paddingTop: 0,
    paddingBottom: 0,
  },
  containerBorder: {
    borderBottomWidth: 1,
    borderBottomColor: Color.grayBorderLineHeader,
  },

  containerCenter: {
    marginTop: Style.PADDING,
    alignItems: 'center',
  },

  containerHalfView: {
    flex: 0.5,
  },
  containerHeader: {
    marginTop: Style.PADDING_LESS5,
    flexDirection: 'row',
  },

  containerRow: {
    flexDirection: 'row',
  },

  imageQr: {
    width: 100,
    height: 100,
  },
});

export default PaperTicketPromotion;
