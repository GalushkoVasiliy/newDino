import React, {Component} from 'react';
import {NetInfo, SafeAreaView, Text, View} from 'react-native';

// Resources
import {Texts} from 'resources/styles';
import {Type} from './ConnectivityType';
import {strings} from 'resources/locales/i18n';

// Styles
import {connectivityStyle} from 'services/connectivity/connectivity.style';

class ConnectivityContainer extends Component {

  constructor(props) {
    super(props);
    this.state = {
      connectionStatus: ''
    };
  }

  componentDidUpdate(prevProps: Readonly<P>, prevState: Readonly<S>, snapshot: SS): void {
    const {acce} = prevProps
  }

  componentDidMount() {
    NetInfo.isConnected.addEventListener(Type.ConnectionChange, this._handleConnectivityChange);
    NetInfo.isConnected.fetch().done( (isConnected) => {
      this._handleConnectivityChange(isConnected)
    });
  }

  componentWillUnmount() {
    NetInfo.isConnected.removeEventListener(Type.ConnectionChange, this._handleConnectivityChange);
  }

  render() {
    const {connectionStatus} = this.state;

    if (connectionStatus === Type.Offline) {
      return (
        <SafeAreaView style={connectivityStyle.container}>
          <View style={connectivityStyle.containerContent}>
            <Text style={ [Texts.textNormal, Texts.textColorWhite, Texts.alignCenter] } numberOfLines={1}>
              {strings('error.networkErrorShort')}
            </Text>
          </View>
        </SafeAreaView>
      );
    }

    return <View/>
  }

  /** PRIVATE METHODS **/
  _handleConnectivityChange = (isConnected) => {
    if (isConnected === true) {
      this.setState({connectionStatus : Type.Online});
      return;
    }

    this.setState({connectionStatus : Type.Offline});
  };
}

export default ConnectivityContainer;