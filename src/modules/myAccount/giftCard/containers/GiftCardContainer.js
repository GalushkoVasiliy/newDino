import React, { Component } from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {Button} from 'react-native-elements';
import {connect} from 'react-redux';

// Actions
import {apiGetGiftCards} from '../GiftCardActions';

// Components
import {Loading} from 'components';

// Containers
import GiftCardsContainer from './GiftCardsContainer';

// Resources
import {strings} from 'resources/locales/i18n';
import {Buttons, Style, Texts} from 'resources/styles';
import Color from 'resources/values/Color';
import Routing from 'Routing';


class GiftCardContainer extends Component {

  componentDidMount() {
    this._apiGetGiftCards();
  }

  render() {
    const { dataGiftCards, isLoading } = this.props;

    if (isLoading && (!dataGiftCards || dataGiftCards.length === 0)) {
      return this.renderLoading();
    }

    return this.renderContent();
  }

  renderContent() {
    const { dataGiftCards } = this.props;

    // Show card view
    if (dataGiftCards && dataGiftCards.length > 0) {
      return <GiftCardsContainer />
    }

    // Show default view
    return (
      <View style={styles.container}>
        <Text style={ [Texts.textNormal, Texts.textColorBlack] }>{strings('giftCard.descriptionAddGiftCard')}</Text>
        <Button
          title={strings('button.addGiftCard')}
          containerViewStyle={ [Buttons.containerButtonAllWidth, styles.containerButton] }
          buttonStyle={Buttons.buttonPrimary}
          textStyle={ [Buttons.buttonText, Texts.textColorWhite] }
          color={Color.white}
          onPress={this._onPressCardAdd}
        />
      </View>
    );
  }

  renderLoading() {
    return (
      <View style={styles.containerLoading}>
        <Loading transparent={true} visible={true} />
      </View>
    )
  }

  /** PRIVATE METHODS **/
  _apiGetGiftCards = () => {
    this.props.apiGetGiftCards();
  };

  _onPressCardAdd = () =>{
    Routing.route(Routing.myAccountGiftCardAdd);
  };
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: Style.PADDING
  },
  containerButton: {
    marginTop: Style.PADDING
  },
  containerLoading: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center'
  }
});

const mapStateToProps = ({ GiftCardReducer }) => {
  const { dataGiftCards, isLoading } = GiftCardReducer;
  return { dataGiftCards, isLoading };
};

const mapStateToPropsAction = {
  apiGetGiftCards
};

export default connect(mapStateToProps, mapStateToPropsAction)(GiftCardContainer);