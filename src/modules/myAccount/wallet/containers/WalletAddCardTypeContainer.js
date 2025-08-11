import React, { Component } from 'react';
import { StyleSheet, Text, View, FlatList, Platform } from 'react-native';
import { connect } from 'react-redux';

// Actions
import { apiGetCardTypes, setWalletState } from "../WalletActions";

// Components
import { Loading } from 'components';
import { ImageCard } from '../components/ImageCard';

// Containers

// Resources
import { strings } from 'resources/locales/i18n';
import { Style, Texts } from 'resources/styles';
import Color from 'resources/values/Color';
import Routing from 'Routing';
import WalletManager from '../managers/WalletManager'



class WalletAddCardTypeContainer extends Component {

  componentDidMount() {
    this._apiGetCardTypes();
  }
  render() {
    const { cardTypesData, isLoadingGetCardTypes } = this.props;

    return (
      <View style={styles.container}>
        { isLoadingGetCardTypes ?
          this.renderLoading()
          :
          <FlatList
            data={cardTypesData}
            renderItem={({ item, index }) => this.renderCard(item, index)}
            keyExtractor={item => item.id}
            ListHeaderComponent={() => {
              return <Text style={[Texts.title, Texts.alignLeft, styles.textTitle]}>
                {strings('title.addCard')}
              </Text>
            }}
            ListHeaderComponentStyle={styles.header}
          />
        }
      </View>
    );
  }

  renderCard(item, index) {
    const cardId = WalletManager.getCardId(item);
    const cardName = WalletManager.getCardName(item);
    const cardType = WalletManager.getCardCode(item)
    const imageUrl = WalletManager.getImageUrl(item);
    const isDinoBP = WalletManager.getIfIsDinoBP(item)

    return (
      <ImageCard
        cardType={cardType}
        imageUrl={imageUrl}
        index={index}
        style={styles.card}
        onPress={() => this._setCardType(cardType, cardName, cardId, isDinoBP)}
      />
    )
  };

  renderLoading() {
    return (
      <View style={styles.containerLoading}>
        <Loading transparent={true} visible={true} />
      </View>
    )
  }

  /** PRIVATE METHODS **/
  _apiGetCardTypes = () => {
    this.props.apiGetCardTypes();
  };

  _clearWalletCardType() {
    this.props.clearWalletCardType()
  }

  _setCardType(cardType, cardName, cardId, isDinoBP) {
    this.props.setWalletState({ prop: 'cardId', value: cardId });
    this.props.setWalletState({ prop: 'cardName', value: cardName });
    this.props.setWalletState({ prop: 'cardType', value: cardType });
    this.props.setWalletState({ prop: 'isDinoBP', value: isDinoBP });

    Routing.route(Routing.myAccountWalletAddCardSelect)
  }
}

/** STYLES **/
const widthBanner = Platform.OS === 'ios' ? Style.DEVICE_WIDTH * 1.9 / 3 : Style.DEVICE_WIDTH * 1.9 / 3;
const heightBanner = Platform.OS === 'ios' ? widthBanner / 1.5 : widthBanner / 1.5;

const styles = StyleSheet.create({
  card: {
    width: widthBanner,
    height: heightBanner,
    paddingLeft: 0,
    paddingRight: 0,
    marginTop: 0,
    marginBottom: Style.PADDING,
    alignSelf: 'center'
  },
  container: {
    flex: 1,
    marginTop: 0,
  },
  containerLoading: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center'
  },
  header: {
    padding: Style.PADDING
  },
  textTitle: {
    color: Color.second,
  },
});


const mapStateToProps = ({ WalletReducer }) => {
  const { cardsData, cardType, cardTypesData, isLoadingGetCardTypes, } = WalletReducer;
  return { cardsData, cardType, cardTypesData, isLoadingGetCardTypes, };
};

const mapStateToPropsAction = {
  apiGetCardTypes,
  setWalletState,
};

export default connect(mapStateToProps, mapStateToPropsAction)(WalletAddCardTypeContainer);
