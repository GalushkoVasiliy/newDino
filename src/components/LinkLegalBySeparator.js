import React from 'react';
import { StyleSheet, Text } from 'react-native';
import { Texts } from 'resources/styles';

const LinkLegalBySeparator = props => {
  const {
    textStyle,
    textLinkStyle,
    legalText,
    separatorStart,
    onPressSecondLink,
    separatorEnd,
    onPressLink,
  } = props;
  const start = legalText.indexOf(separatorStart);
  const end = legalText.indexOf(separatorEnd);

  const endLegalText = legalText.substr(
    end + separatorEnd.length,
    legalText.length,
  );
  const startSecond = endLegalText.indexOf(separatorStart);
  const endSecond = endLegalText.indexOf(separatorEnd);

  if (!legalText) {
    return null;
  }

  if (start === -1 || end === -1) {
    return (
      <Text
        style={[
          Texts.instructions,
          Texts.alignJustify,
          styles.text,
          textStyle,
        ]}>
        {legalText}
      </Text>
    );
  }

  if (startSecond === -1 || endSecond === -1) {
    return (
      <Text
        style={[
          Texts.instructions,
          Texts.alignJustify,
          styles.text,
          textStyle,
        ]}>
        {legalText.substr(0, start)}
        <Text
          onPress={onPressLink}
          style={[Texts.textColorSecond, textLinkStyle]}>
          {legalText.substr(
            start + separatorStart.length,
            end - start - separatorEnd.length,
          )}
        </Text>
        {legalText.substr(end + separatorEnd.length, legalText.length)}
      </Text>
    );
  }

  return (
    <Text
      style={[Texts.instructions, Texts.alignJustify, styles.text, textStyle]}>
      {legalText.substr(0, start)}
      <Text
        onPress={onPressLink}
        style={[Texts.textColorSecond, textLinkStyle]}>
        {legalText.substr(
          start + separatorStart.length,
          end - start - separatorEnd.length,
        )}
      </Text>
      {endLegalText.substr(0, startSecond)}

      <Text
        onPress={onPressSecondLink}
        style={[Texts.textColorSecond, textLinkStyle]}>
        {endLegalText.substr(
          startSecond + separatorStart.length,
          endSecond - startSecond - separatorEnd.length,
        )}
      </Text>

      {endLegalText.substr(
        endSecond + separatorEnd.length,
        endLegalText.length,
      )}
    </Text>
  );
};

const styles = StyleSheet.create({
  text: {
    marginTop: 10,
  },
});

export { LinkLegalBySeparator };
