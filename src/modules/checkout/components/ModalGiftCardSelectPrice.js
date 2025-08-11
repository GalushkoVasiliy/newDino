import React, {Component} from 'react';
import {Dimensions, Modal, StyleSheet, View, Text, TextInput, Keyboard} from "react-native";
import {connect} from "react-redux";

// Resources
import {strings} from 'resources/locales/i18n';
import {Buttons, Style, Texts} from 'resources/styles';
import Color from 'resources/values/Color';
import {Button} from "react-native-elements";

const WINDOW_WIDTH  = Dimensions.get('window').width;
const WINDOW_HEIGHT = Dimensions.get('window').height;

import {FloatingCloseButton, TextInputLayoutItem} from "../../../components";

class ModalGiftCardSelectPrice extends Component {

  constructor(props) {
    super(props);

    this.state = {
      price: 0.0
    }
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
            <View style={{flex: 0.15, flexDirection: 'row', justifyContent: 'center'}}>
              <View style={{flex: 0.85}}>
              </View>
              <View style={{flex: 0.15, justifyContent: 'center', alignItems: 'center'}}>
                <FloatingCloseButton
                  containerStyle={{position: 'relative', padding: 0, height: 25, width: 25}}
                  onPress={() => this.props.onPressClose()}
                />
              </View>
            </View>
            <View style={{flex: 0.85, justifyContent: 'center', alignItems: 'center', padding: 10, paddingTop: 0}}>
              <Text style={ [Texts.textColorBlack, {marginBottom: 15}] }>{strings('checkoutListGiftCard.modalGiftCard.message')}</Text>
              <TextInputLayoutItem
                borderColor={Color.primary}
                containerStyle={styles.containerTextInputLayout}
                style={{marginTop: 0}}
                placeholder={strings('checkoutListGiftCard.placeholder')}
                value={this.state.price}
                autoCapitalize={'none'}
                keyboardType={"decimal-pad"}
                onValueChange={this._onChange}
              />
              <Button
                title={strings('checkoutListGiftCard.modalGiftCard.button')}
                containerViewStyle={Buttons.containerButton80Width}
                buttonStyle={ Buttons.buttonPrimary }
                textStyle={ [Buttons.buttonText, Texts.textColorWhite] }
                color={Color.white}
                onPress={() => this.props.onPressButton(this.state.price) } />
            </View>
          </View>
        </View>
      </Modal>
    )
  }

  _onChange = (field, price) => {
    this.setState({price: price});
  }
}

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
    height: WINDOW_HEIGHT * 0.40,
    borderRadius: 4,
    elevation: 3,
    shadowColor: '#555',
    shadowOffset: {width: 2, height: 2},
    shadowRadius: 2,
    shadowOpacity: 1
  },
  containerTextInputLayout: {
    flex: 0.65
  },
  containerClose: {
    flex: 0.15,
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
  },
});


export default connect(null, null)(ModalGiftCardSelectPrice);