'use strict';
import React from 'react';
import { StyleSheet, View } from 'react-native';

// We Import our Stylesheet
import { Style } from '../resources/styles';

const Card = props => {
  return <View style={styles.container}>{props.children}</View>;
};

const styles = StyleSheet.create({
  container: {
    width: Style.CARD_WIDTH,
    //height: Style.CARD_HEIGHT,
    padding: Style.CARD_PADDING_X,
    paddingTop: Style.CARD_PADDING_Y,
    paddingBottom: Style.CARD_PADDING_Y,
    borderWidth: 1,
    borderRadius: 2,
    borderColor: '#ddd',
    borderBottomWidth: 0,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 1,
    marginLeft: 5,
    marginRight: 5,
    marginTop: 10,
  },
  text: {
    fontSize: Style.FONT_SIZE,
    lineHeight: Style.FONT_SIZE * 1.5,
  },
});

export { Card };
