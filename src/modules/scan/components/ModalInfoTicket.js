import React, {Component} from 'react';
import {Dimensions, Image, Modal, StyleSheet, Text, View} from 'react-native';
import {Button} from 'react-native-elements';
import {connect} from 'react-redux';

// Actions
import {setShowInfo} from 'modules/digitalTicket/DigitalTicketActions';

// Components
import {FloatingCloseButton} from 'components';

// Resources
import {strings} from 'resources/locales/i18n';
import {Buttons, Style, Texts} from 'resources/styles';
import Color from 'resources/values/Color';

const WINDOW_WIDTH  = Dimensions.get('window').width;
const WINDOW_HEIGHT = Dimensions.get('window').height;

const image = require('../../../resources/assets/images/qr.png');

class ModalInfoTicket extends Component {

  constructor(props) {
    super(props);
  }

  render() {
    return (
      <Modal
        visible={this.props.visible}
        transparent
        onRequestClose={() => null}
      >
        <View style={styles.container}>
          <View style={styles.containerModal}>
            <View style={styles.containerTop}>
              <FloatingCloseButton
                containerStyle={styles.containerCloseButton}
                onPress={this.props.onPress}
              />
              <View style={styles.containerTextMessage}>
                <Text style={[Texts.textColorBlack, Texts.alignLeft, {paddingRight: 15, paddingLeft: 15}]}>
                  {strings('digitalTicket.modalInfoTicket.message')}
                </Text>
              </View>
            </View>
            <View style={styles.containerBody}>
              <Image
                style={styles.imageLogo}
                source={image}
                resizeMode={'contain'}
              />
            </View>
            <View style={styles.containerBottom}>
              <Button
                title={strings('digitalTicket.modalInfoTicket.button')}
                containerViewStyle={Buttons.containerButton80Width}
                buttonStyle={Buttons.buttonPrimary}
                textStyle={ [Buttons.buttonText, Texts.textColorWhite] }
                color={Color.white}
                onPress={ this._setShowInfo } />
            </View>
          </View>
        </View>
      </Modal>
    )
  }

  _setShowInfo = () => {
    this.props.setShowInfo(false);
    this.props.onPress();
  }
}

const iconSize = Style.ICON_SIZE;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    alignItems: 'center',
    justifyContent: 'center'
  },
  containerModal: {
    backgroundColor: Color.white,
    width: WINDOW_WIDTH * 0.85,
    height: WINDOW_HEIGHT * 0.65,
    borderRadius: 4,
    elevation: 3,
    shadowColor: '#555',
    shadowOffset: {width: 2, height: 2},
    shadowRadius: 2,
    shadowOpacity: 1
  },
  containerTop: {
    flex: 0.30,
    flexDirection: 'column',
    borderColor: Color.grayBanner,
    borderBottomWidth: 1
  },
  containerBody: {
    flex: 0.40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  containerBottom: {
    flex: 0.30,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center'
  },
  imageLogo: {
    flex: 1,
    width: Style.DEVICE_WIDTH / 2,
    height: '100%',
    marginTop: Style.PADDING_LESS5,
    marginBottom: Style.PADDING_LESS5,
  },
  containerCloseButton: {
    position: 'relative',
    alignSelf: 'flex-end',
    padding: 10
    // alignItems: 'flex-end',
    // justifyContent: 'flex-end',
    // flex: 0.2,
    // paddingRight: 5,
    // paddingTop: 5
  },
  containerTextMessage: {
    flex: 0.8,
    alignItems: 'center',
    justifyContent: 'center'
  },
  closeButton: {
    height: iconSize,
    width: iconSize,
    tintColor: Color.second,
  },
});


const mapStateToPropsAction = {
  setShowInfo
};

export default connect(null, mapStateToPropsAction)(ModalInfoTicket);
