import React, {Component} from 'react';
import {Image, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {connect} from 'react-redux';

// Resources
import {getAsset} from 'resources/assets/assets';
import {strings} from 'resources/locales/i18n';
import {Style, Texts} from 'resources/styles';
import Color from 'resources/values/Color';


class DigitalTicketBannerContainer extends Component {

  state = {
    assets: getAsset(),
    hideBanner: false
  };

  render() {
    const { isLoading, onlyDigitalTicket } = this.props;
    const { hideBanner } = this.state;

    // Don't show banner
    if (hideBanner === true) {
      return <View />
    }

    // Wait until api call finish to hide/show banner
    if ((!isLoading && onlyDigitalTicket === true) || (isLoading && onlyDigitalTicket === false)) {
      return <View />;
    }

    return (
      <View style={styles.container}>
        {this.renderContentLeft()}
        {this.renderContentMiddle()}
        {this.renderContentRight()}
      </View>
    );
  }

  renderContentLeft() {
    const { assets } = this.state;

    return (
      <TouchableOpacity
        style={styles.containerLeft}
        onPress={this._onPressClose}
      >
        <Image
          style={styles.image}
          source={assets['times-circle']}
          resizeMode={'contain'}
        />
      </TouchableOpacity>
    )
  }

  renderContentMiddle() {
    return (
      <View style={styles.containerMiddle}>
        <Text numberOfLines={2} style={Texts.textColorWhite}>
          {strings('digitalTicket.textTicketDigital')}
        </Text>
      </View>
    )
  }

  renderContentRight() {
    const { assets } = this.state;

    return (
      <View style={styles.containerRight}>
        <Image
          style={styles.image}
          source={assets['arrow-up-circle']}
          resizeMode={'contain'}
        />
      </View>
    )
  }

  /** PRIVATE METHODS **/
  _onPressClose = () => {
    this.setState({ hideBanner: true });
  };
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: Color.second,
    borderBottomWidth: 1,
    borderBottomColor: Color.lightGrey
  },
  containerLeft: {
    flex: 0.1,
    alignItems: 'center',
    justifyContent: 'center'
  },
  containerMiddle:{
    flex: 0.75,
    padding: Style.PADDING_LESS5
  },
  containerRight: {
    flex: 0.15,
    alignItems: 'center',
    justifyContent: 'center'
  },
  image: {
    width: 20,
    height: 20,
    tintColor: Color.orange
  }
});

const mapStateToProps = ({ UserExtraInfoReducer }) => {
  const { isLoading, onlyDigitalTicket } = UserExtraInfoReducer;
  return { isLoading, onlyDigitalTicket };
};

export default connect(mapStateToProps, null)(DigitalTicketBannerContainer);
