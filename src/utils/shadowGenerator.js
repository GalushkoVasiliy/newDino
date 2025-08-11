export const shadowGenerator = ({
  platform,
  shadowColorIos,
  yOffset,
  xOffset,
  shadowOpacity,
  shadowRadius,
  elevation,
  shadowColorAndroid,
}) => {
  if (platform === 'ios') {
    return {
      shadowColor: shadowColorIos,
      shadowOffset: {width: xOffset, height: yOffset},
      shadowOpacity,
      shadowRadius,
    };
  } else if (platform === 'android') {
    return {
      elevation,
      shadowColor: shadowColorAndroid,
    };
  }
};
