import React, { Component } from 'react';
import { StyleSheet, Text, View, FlatList, Platform } from 'react-native';
import { Button } from 'react-native-elements';
import { connect } from 'react-redux';

// Actions
import {
  apiGetCardTypes,
  apiGetOneTypeUserCards,
  apiGetUserCardTypes,
  setWalletState
} from "../WalletActions";

// Components
import { Loading } from 'components';
import { ImageCard } from '../components/ImageCard';

// Containers

// Resources
import { strings } from 'resources/locales/i18n';
import { Buttons, Style, Texts } from 'resources/styles';
import Color from 'resources/values/Color';
import Routing from 'Routing';
import WalletManager from '../managers/WalletManager'


class WalletCardListContainer extends Component {
  _hasUnmounted = false;

  state = {
    userCardTypes: null
  }

  constructor(props) {
    super(props);
    this._apiGetUserCardTypes();
  }

  componentDidMount() {
    this._apiGetUserCardTypes('then');
  }

  componentWillUnmount(){
    this._hasUnmounted = true;
  }

  render() {
    const { isLoadingGetUserCardTypes } = this.props;

    if (this.state.userCardTypes === null) {
      return this.renderLoading();
    }

    return this.renderContent();
  }

  renderButton() {
    return (
      <Button
        title={strings('button.addCard')}
        containerViewStyle={[Buttons.containerButtonAllWidth, styles.containerButton]}
        buttonStyle={Buttons.buttonPrimary}
        textStyle={[Buttons.buttonText, Texts.textColorWhite]}
        color={Color.white}
        onPress={this._onPressCardAdd}
      />
    )
  }

  renderImageCard(item, index) {
    const cardId = WalletManager.getCardId(item);
    const cardType = WalletManager.getCardCode(item);
    const imageUrl = WalletManager.getImageUrl(item);
    const isDinoBP = WalletManager.getIfIsDinoBP(item)

    return (
      <ImageCard
        cardType={cardType}
        imageUrl={imageUrl}
        index={index}
        style={styles.card}
        onPress={() => this._handleCardTypeAction(cardType, cardId, isDinoBP)}
      />
    )
  };

  renderContent() {
    const { userCardTypes } = this.props;

    if (!userCardTypes || userCardTypes.length === 0) {
      return (
        <View style={styles.container}>
          <View style={{ padding: Style.PADDING, paddingBottom: 0 }}>
            <Text style={[Texts.title, Texts.alignLeft, styles.textTitle]}>
              {strings('title.myCards')}
            </Text>
            <Text>
              <Text style={[Texts.textNormal, Texts.textColorBlack]}>{strings('wallet.noCards')}</Text>
              <Text style={[Texts.textNormal, Texts.textColorSecond]}> {strings('button.addCard')}</Text>
            </Text>
          </View>
          {this.renderButton()}
        </View>
      )
    }

    return (
      <View>
        { this.renderCardList()}
      </View>
    );
  }

  renderCardList() {
    const { userCardTypes } = this.props;
    return (

      <FlatList
        data={userCardTypes}
        renderItem={({ item, index }) => this.renderImageCard(item, index)}
        keyExtractor={item => item.id}
        ListHeaderComponent={() => {
          return <Text style={[Texts.title, Texts.alignLeft, styles.textTitle]}>
            {strings('title.myCards')}
          </Text>
        }}
        ListHeaderComponentStyle={styles.header}
        ListFooterComponent={() => this.renderButton()}
      />
    );
  }

  renderLoading() {
    return (
      <View style={styles.containerLoading}>
        <Loading transparent={true} visible={true} color={Color.primary} />
      </View>
    )
  }
  /** PRIVATE METHODS **/

  _apiGetCardTypes = () => {
    this.props.apiGetCardTypes();
  };

  _apiGetOneTypeUserCards = () => {
    this.props.apiGetOneTypeUserCards();
  };

  _apiGetUserCards = () => {
    this.props.apiGetUserCards();
  };

  _apiGetUserCardTypes = (then) => {
    this.props.apiGetUserCardTypes().then(response => {
      if (then && !this._hasUnmounted) {
        const { userCardTypes } = this.props
        this.setState({ userCardTypes })
      }
    });
  };

  _handleCardTypeAction(cardType, cardId, isDinoBP) {
    this.props.setWalletState({ prop: 'cardId', value: cardId });
    this.props.setWalletState({ prop: 'cardType', value: cardType });
    this.props.setWalletState({ prop: 'isDinoBP', value: isDinoBP });

    Routing.route(Routing.myAccountWalletMyCardList);
  }

  _onPressCardAdd = () => {
    Routing.route(Routing.myAccountWalletAddCardType)
  };
}

/** STYLES **/
const heightBanner = Platform.OS === 'ios' ? Style.DEVICE_HEIGHT / 3.5 : Style.DEVICE_HEIGHT / 3.7;
const widthBanner = Platform.OS === 'ios' ? Style.DEVICE_WIDTH : Style.DEVICE_WIDTH;

const styles = StyleSheet.create({
  card: {
    width: widthBanner,
    height: heightBanner,
    marginTop: 0,
    paddingHorizontal: Style.PADDING,
    marginBottom: Style.PADDING,
    alignSelf: 'center'
  },
  container: {
    flex: 1,
    marginTop: 0,
  },
  containerButton: {
    paddingHorizontal: Style.PADDING,
    paddingBottom: Style.PADDING3,
    marginTop: Style.PADDING
  },
  containerLoading: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center'
  },
  header: {
    padding: Style.PADDING,
  },
  textTitle: {
    color: Color.second,
  },
});


const mapStateToProps = ({ WalletReducer }) => {
  const {
    cardTypesData,
    cardType,
    isLoadingGetCardTypes,
    isLoadingGetUserCardTypes,
    isLoadingGetOneTypeUserCards,
    userCardTypes
  } = WalletReducer;
  return {
    cardTypesData,
    cardType,
    isLoadingGetCardTypes,
    isLoadingGetUserCardTypes,
    isLoadingGetOneTypeUserCards,
    userCardTypes
  };
};

const mapStateToPropsAction = {
  apiGetCardTypes,
  apiGetOneTypeUserCards,
  apiGetUserCardTypes,
  setWalletState,
};

export default connect(mapStateToProps, mapStateToPropsAction)(WalletCardListContainer);
