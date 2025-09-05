import React, { Component } from 'react';
import { View, StyleSheet, Text, Platform } from 'react-native';
import { connect } from 'react-redux';
import Config from 'react-native-config';

//resources
import { getInfoMobile } from 'services/api/API';
import { strings } from 'resources/locales/i18n';
import { Texts } from 'resources/styles';
import Color from 'resources/values/Color';

class AppVersionContainer extends Component {
  render() {
    const value = getInfoMobile(true);

    return (
      <View style={styles.container}>
        {this._renderItem(
          strings('appVersion.applicationVersion'),
          Platform.OS === 'ios'
            ? Config.APP_BUILD_NAME_IOS
            : Config.APP_BUILD_NAME_ANDROID,
          true,
        )}
        {this._renderItem(
          strings('appVersion.brand'),
          value?.brand
            ? value?.brand?.charAt(0)?.toUpperCase() + value?.brand?.slice(1)
            : '',
          true,
        )}
        {this._renderItem(strings('appVersion.model'), value?.model, true)}
        {this._renderItem(
          strings('appVersion.os'),
          Platform.OS === 'ios' ? 'iOS' : 'Android',
          true,
        )}
        {this._renderItem(
          strings('appVersion.osVersion'),
          value?.systemVersion,
          false,
        )}
      </View>
    );
  }

  _renderItem(title, version, borderBottom) {
    const styleBorderBottom = borderBottom ? { ...styles.borderBottom } : {};
    return (
      <View style={{ ...styles.item, ...styleBorderBottom }}>
        <Text
          style={[
            Texts.textNormal,
            Texts.textColorPrimary,
            Texts.textFontWeightBold,
          ]}>
          {title}
        </Text>
        <Text style={[Texts.textNormal]}>{version}</Text>
      </View>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: Color.white,
  },
  item: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexDirection: 'row',
    paddingVertical: 10,
  },
  borderBottom: {
    borderBottomWidth: 1,
    borderBottomColor: 'gray',
    borderStyle: 'solid',
  },
});

const mapStateToProps = () => {
  return {};
};

const mapStateToPropsAction = {};

export default connect(
  mapStateToProps,
  mapStateToPropsAction,
)(AppVersionContainer);
