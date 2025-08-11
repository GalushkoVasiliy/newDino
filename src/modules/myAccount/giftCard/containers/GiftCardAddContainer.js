import React, {Component} from 'react';
import {Keyboard, ScrollView, StyleSheet, Text, View} from 'react-native';
import {Button} from 'react-native-elements';
import {connect} from 'react-redux';

// Actions
import {apiPostGiftCardAdd, clearDataGiftCardAdd, setCardNumberSpaces, setStateGiftCard} from '../GiftCardActions';

// Components
import GiftCardForm from '../components/GiftCardForm';

// Resources
import {strings} from 'resources/locales/i18n';
import {Buttons, Style, Texts} from 'resources/styles';
import Color from 'resources/values/Color';


class GiftCardAddContainer extends Component {

  componentWillUnmount() {
    Keyboard.dismiss();
    this._clearData();
  }

  render() {
    return (
      <ScrollView
        keyboardDismissMode={'interactive'}
        keyboardShouldPersistTaps={'handled'}
      >
        <View style={styles.container}>
          {this.renderImage()}
          {this.renderForm()}
          {this.renderButton()}
        </View>
      </ScrollView>
    )
  }

  renderButton() {
    const { isLoading } = this.props;

    return (
      <Button
        title={!isLoading ? strings('button.addCard') : ''}
        containerViewStyle={ [Buttons.containerButtonAllWidth, styles.containerButton] }
        buttonStyle={Buttons.buttonPrimary}
        textStyle={ [Buttons.buttonText, Texts.textColorWhite] }
        color={Color.white}
        loading={isLoading}
        onPress={!isLoading ? this._onPressCardAdd : null}
      />
    )
  }

  renderForm() {
    const { cardNumber, error } = this.props;

    return (
      <GiftCardForm
        card={cardNumber}
        error={error}
        onValueChange={this._handleValueChange}
      />
    )
  }

  renderImage() {
    return (
      <View style={styles.containerImage}>
        <View style={styles.containerImageText}>
          <Text style={ [Texts.textSmaller, Texts.textColorWhite, Texts.alignRight, styles.textCard] }>{'0000 0000 0000 0'}</Text>
        </View>
      </View>
    )
  }

  /** PRIVATE METHODS **/
  _apiPostGiftCardAdd = () => {
    this.props.apiPostGiftCardAdd(this.props);
  };

  _clearData = () => {
    this.props.clearDataGiftCardAdd();
  };

  _handleValueChange = (prop, value) => {
    if (prop === 'cardNumber') {
      value = setCardNumberSpaces(value);
    }
    this.props.setStateGiftCard({ prop, value });
  };

  _onPressCardAdd = () => {
    Keyboard.dismiss();
    this._apiPostGiftCardAdd();
  };
}

const cardWidth = Style.DEVICE_WIDTH / 1.8;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: Style.PADDING
  },
  containerButton: {
    marginTop: Style.PADDING
  },
  containerImage: {
    height: cardWidth / 1.6,
    width: cardWidth,
    alignSelf: 'center',
    borderWidth: 1,
    borderRadius: 5,
    borderColor: Color.primary,
    padding: Style.PADDING,
    marginVertical: Style.PADDING
  },
  containerImageText: {
    flex: 1,
    alignItems: 'flex-end',
    justifyContent: 'flex-end',
    paddingBottom: Style.PADDING_LESS5
  },
  textCard: {
    backgroundColor: Color.second,
    padding: 2,
  }
});

const mapStateToProps = ({ GiftCardReducer }) => {
  const { cardNumber, error, isLoading } = GiftCardReducer;
  return { cardNumber, error, isLoading };
};

const mapStateToPropsAction = {
  apiPostGiftCardAdd,
  clearDataGiftCardAdd,
  setStateGiftCard
};

export default connect(mapStateToProps, mapStateToPropsAction)(GiftCardAddContainer);