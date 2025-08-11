import React from 'react';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import {strings} from '../resources/locales/i18n';
import {Style, Texts} from '../resources/styles/index';

const Step = Object.freeze({
  ONE: 'ONE',
  LAST: 'LAST',
});

const Breadcrumb = (props) => {
  const { step, titleMiddle, newsDetailName, onPressHome, onPressTitleMiddle } = props;
  const titleHome       = `${strings('title.home')} / `;
  const bar = '/';

  // STEP TWO -> NEWS DETAIL
  if (step === Step.LAST) {
    return (
      <View style={styles.container}>
        <Text numberOfLines={3}>
          <Text style={ [Texts.textSmall, Texts.textColorGray] } onPress={onPressHome}>
            {titleHome}
          </Text>
          <Text style={ [Texts.textSmall, Texts.textColorGray] } onPress={onPressTitleMiddle}>
            {`${titleMiddle} ${bar} `}
          </Text>
          <Text style={ [Texts.textSmall, Texts.textColorPrimary] }>
            {newsDetailName}
          </Text>
        </Text>
      </View>
    )
  }

  // STEP ONE -> NEWS
  return (
    <View style={styles.container}>
      <Text numberOfLines={3}>
        <Text style={ [Texts.textSmall, Texts.textColorGray] } onPress={onPressHome}>
          {titleHome}
        </Text>
        <Text style={ [Texts.textSmall, Texts.textColorPrimary] }>
          {titleMiddle}
        </Text>
      </Text>
    </View>
  )
};

const height = 30;
const styles = StyleSheet.create({
  container: {
    width: '100%',
    minHeight: height,
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
    padding: Style.PADDING_LESS8,
  },
});

export { Breadcrumb, Step };

