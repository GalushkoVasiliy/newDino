import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

// Resources
import { Style, Texts } from '../../../resources/styles';
import Color from '../../../resources/values/Color';

const Title = props => {
  const { textSubtitleStyle, textTitleStyle, subtitle, title } = props;
  const marginTopSubtitle = title && subtitle ? 0 : Style.PADDING;
  return (
    <View>
      {title && (
        <Text style={[Texts.title, styles.title, textTitleStyle]}>{title}</Text>
      )}
      {subtitle && (
        <Text
          style={[
            Texts.subTitle,
            styles.subTitle,
            textSubtitleStyle,
            { marginTop: marginTopSubtitle },
          ]}>
          {subtitle}
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  subTitle: {
    color: Color.primary,
    marginTop: Style.PADDING,
    marginBottom: Style.PADDING,
  },
  title: {
    color: Color.second,
    marginTop: Style.PADDING,
    marginBottom: Style.PADDING,
  },
});

export default Title;
