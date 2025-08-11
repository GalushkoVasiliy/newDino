import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
// Resources
import { Texts } from 'resources/styles/Texts';
import { Style } from 'resources/styles';
import { strings } from '../../../resources/locales/i18n';

const PaperTicketHeader = props => {
  const {
    address,
    business,
    cif,
    image,
    phone,
    document,
    seller,
    date,
    hours,
    code,
  } = props;
  return (
    <View style={styles.container}>
      <View style={styles.containerImage}>
        <Image
          style={styles.imageLogo}
          source={{ uri: image }}
          resizeMode={'contain'}
        />
      </View>
      <View style={styles.containerBusinessText}>
        <Text style={[Texts.textNormalTicket]}>{business}</Text>
        <Text style={[Texts.textNormalTicket]}>
          {strings('paperTicket.cif')} {cif}
        </Text>
        <Text style={[Texts.textNormalTicket]}>{address}</Text>
        <Text style={[Texts.textNormalTicket]}>
          {strings('paperTicket.phone')} {phone}
        </Text>
      </View>

      <View style={styles.containerInfo}>
        {containerInfoText(strings('paperTicket.center'), code, 0.13)}
        {containerInfoText(strings('paperTicket.seller'), seller, 0.15)}
        {containerInfoText(strings('paperTicket.document'), document, 0.42)}
        {containerInfoText(strings('paperTicket.date'), date, 0.2)}
        {containerInfoText(strings('paperTicket.hours'), hours, 0.1)}
      </View>
    </View>
  );
};

const containerInfoText = (title, description, flex) => {
  return (
    <View style={[styles.containerInfoText, { flex: flex }]}>
      <Text
        style={[Texts.textSmallTicket, { fontWeight: '800' }]}
        numberOfLines={1}>
        {title}
      </Text>
      <Text style={[Texts.textSmallTicket]} numberOfLines={1}>
        {description}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: Style.PADDING,
    paddingTop: 0,
    paddingBottom: 0,
  },
  containerBusinessText: {
    alignItems: 'center',
  },
  containerInfo: {
    marginTop: Style.PADDING_LESS5,
    flexDirection: 'row',
  },
  containerInfoText: {
    flex: 0.2,
    flexDirection: 'column',
    margin: Style.PADDING_LESS1,
  },
  containerImage: {
    flex: 0.15,
    alignItems: 'center',
  },
  imageLogo: {
    width: Style.DEVICE_WIDTH / 1.3,
    height: Style.DEVICE_HEIGHT / 6,
  },
});

export default PaperTicketHeader;
