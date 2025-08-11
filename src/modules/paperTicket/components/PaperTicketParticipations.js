import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Style } from '../../../resources/styles';
import { DinoSpacer, DinoText } from '../../../components';
import Color from '../../../resources/values/Color';

const stringsByQuantity = {
  singular: {
    time: 'vez',
    extra: 'participación extra',
  },
  plural: {
    time: 'veces',
    extra: 'participaciones extra',
  },
};

const getTextByQuantity = (quantity, type) => {
  const textByQuantity =
    quantity > 1
      ? stringsByQuantity.plural[type]
      : stringsByQuantity.singular[type];

  return quantity ? textByQuantity : '';
};
const TicketText = props => {
  return (
    <DinoText
      color={Color.primaryText}
      styles={styles.ticketFontFamily}
      {...props}>
      {props.children}
    </DinoText>
  );
};
export const PaperTicketParticipations = ({
  participations,
  title,
  promoText,
}) => {
  return (
    <View style={styles.participationsContainer}>
      <TicketText center>
        {'********************************************'}
      </TicketText>
      <TicketText size="h5" center>
        {title}
      </TicketText>
      <DinoSpacer />
      <TicketText center>{promoText}</TicketText>
      <TicketText center>
        {'********************************************'}
      </TicketText>
    </View>
  );
};

const styles = StyleSheet.create({
  participationsContainer: {
    paddingHorizontal: Style.PADDING,
  },
  ticketFontFamily: {
    fontFamily: 'ticketing',
  },
});
