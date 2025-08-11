import React from 'react';
import {
  Dimensions,
  Text,
  View
} from 'react-native';
const HeaderSubtitle = (props) => {
  const { subTitle, subTitleExtraData } = props;

  return (
    <View style={ styles.container }>
      {/* SubTitle */}
      { (subTitle) ? _renderHeaderSubTitle(subTitle, subTitleExtraData) : null }
    </View>
  );
};

const _renderHeaderSubTitle = (subTitle, subTitleExtraData) => {
  return (
    <View style={{ flexDirection: 'row' }} >
      <Text style={ styles.textSubTitle }>{ subTitle.toUpperCase() }</Text>
      {
        (subTitleExtraData)
          ? <Text style={ [styles.textSubTitle, styles.textSubTitleExtraData] }>{ subTitleExtraData.toUpperCase() }</Text>
          : null
      }
    </View>
  );
};

const styles = {

  container: {
    height: 25,
    justifyContent: 'center',
    alignItems: 'center',
  },

  textSubTitle: {
    fontSize: 16,
    color: '#737376',
    textAlign: 'center',
    alignSelf: 'center',
  },

  textSubTitleExtraData: {
    color: '#12852F',
    fontWeight: 'bold'
  },
};

export { HeaderSubtitle };
