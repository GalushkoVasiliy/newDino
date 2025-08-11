import React, {Component} from 'react';
import {FlatList, ImageBackground, StyleSheet, View} from 'react-native';

import {Button} from 'react-native-elements';
import {connect} from 'react-redux';

// Actions
import {getDinoTurnSectionNameById} from 'services/app/AppActions';
import {
  apiGetDinoTurn,
  apiPostDinoTurn,
  existsTurnUser,
  getItemSectionId,
  getItemTurnValue,
  getItemTurnUser,
  intervalEnd,
  intervalStart
} from 'modules/dinoTurn/DinoTurnActions';

// Components
import {NoData} from 'components';

// Resources

import {strings} from 'resources/locales/i18n';
import {Buttons, Style, Texts} from 'resources/styles';
import Color from 'resources/values/Color';
import Routing from 'Routing';
import ShopHomeTop from '../../shopHome/components/ShopHomeTop';
import DinoTurnComponent from '../components/DinoTurnComponent';
import DinoTurnHeaderComponent from '../components/DinoTurnHeaderComponent';
import {getDinoTurnImageById} from '../../../services/app/AppActions';
import {getTurnUser} from '../managers/DinoTurnManager';


class DinoTurnContainer extends Component {

  state = {
    sectionId: ''
  };

  componentDidMount() {
    this._apiGetAllTurns();
    this._intervalStart();
  }

  componentWillUnmount() {
    this._intervalEnd();
  }

  render() {
    const { dataDinoTurn, isLoading, dinoTurnBackground } = this.props;

    return (
      <View style={styles.container}>
        <ImageBackground
          style={{ flex:1 }}
          source={{uri: dinoTurnBackground}}
          resizeMode={'stretch'}
          >
          {this.renderShop()}
          <View style={{flex: 0.9}}>
            <FlatList
              extraData={this.state}
              data={dataDinoTurn}
              refreshing={isLoading}
              onRefresh={this._onFlatListRefresh}
              keyExtractor={ (item, index) => index.toString() }
              ListHeaderComponent={ () => this._renderHeaderItem() }
              ListFooterComponent={ () => this._renderFooterItem() }
              renderItem={ ({ item }) => this._renderItem(item) }
              ListEmptyComponent={!isLoading && this._renderEmptyList}
            />
          </View>
        </ImageBackground>
      </View>
    )
  }

  renderShop(){
    const { shop, userIsLocalized } = this.props;
    const shopName = shop && shop.name ? shop.name : "";

    return(
      <View style={styles.containerTop}>
        <ShopHomeTop
          shopName={shopName}
          isNotification={userIsLocalized}
          onPress={() => this._onPressChangeShop()}
        />
      </View>
    )
  }

  /** PRIVATE METHODS **/
  _apiGetAllTurns = () => {
    this.props.apiGetDinoTurn();
  };

  _apiTakeTurn = (item) => {
    this.props.apiPostDinoTurn(item);
  };

  _intervalEnd = () => {
    this.props.intervalEnd(this.props);
  };

  _intervalStart = () => {
    this.props.intervalStart(this.props);
  };

  _onFlatListRefresh = () => {
    this._apiGetAllTurns();
  };

  _onPressAskTurn = (item) => {
    const sectionId = getItemSectionId(item);
    this.setState({sectionId});
    this._apiTakeTurn(item);
  };

  _onPressChangeShop = () => {
    Routing.route(Routing.shopMap, {type: 'push', changeShop: true});
  };

  _onPressItem = (item) => {
    Routing.route(Routing.dinoTurnFullView, {item})
  };

  _renderEmptyList = () => {
    return (
      <NoData textStyle={ [Texts.textNormal, Texts.alignCenter] }>
        {strings('dinoTurn.emptyList')}
      </NoData>
    )
  };

  _renderItem = (item) => {
    const { x360Sections, imagesBaseHost } = this.props;
    const sectionId = getItemSectionId(item);
    const current   = getItemTurnValue(item);
    const userTurn  = getItemTurnUser(item);
    const title     = getDinoTurnSectionNameById(x360Sections, sectionId);
    const icon      = getDinoTurnImageById(x360Sections, sectionId);

    return (
      <DinoTurnComponent
        sectionId={sectionId}
        title={title}
        userTurn={userTurn}
        current={current}
        onPress={() => this._apiTakeTurn(item)}
        imagesBaseHost={imagesBaseHost}
        icon={icon}
      />
    )
  };

  _renderHeaderItem= () => {
    return(
      <DinoTurnHeaderComponent/>
    )
  }

  _renderFooterItem= () => {
    const { isLoadingButton, dataDinoTurn } = this.props
    let isDisable = true

    dataDinoTurn.map((item) => {
      if (!getTurnUser(item)){
        isDisable = false
      }
    })

    return(
      <View style={{ margin: Style.PADDING }}>
        <Button
          title={ !isLoadingButton ? strings("dinoTurn.button") : ''}
          containerViewStyle={ Buttons.containerButtonAllWidth }
          buttonStyle={ [Buttons.buttonPrimary, {marginTop: 0}] }
          textStyle={ [Buttons.buttonTextBold, Texts.textColorWhite] }
          color={Color.white}
          loading={isLoadingButton}
          disabled={isDisable}
          disabledStyle={[Buttons.buttonGrayGrayBorder, {marginTop: 0}]}
          disabledTextStyle={Texts.textColorGray}
          onPress={ !isLoadingButton ? () => this._apiTakeTurn() : null }
        />
      </View>
    )
  }
}

const itemHeight = 100;
const styles = StyleSheet.create({
  container: {
    flex: 1
  },
  containerButton: {
    marginTop: 0
  },
  containerItem: {
    flex: 1,
    height: itemHeight,
    flexDirection: 'row',
    alignItems: 'center',
    padding: Style.PADDING_LESS5,
    borderBottomWidth: 1,
    borderBottomColor: Color.lightGrey
  },

  containerItemNumberCurrent: {
    flex: 0.3,
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center'
  },
  containerItemNumberUser: {
    flex: 0.35,
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center'
  },
  containerItemTicket: {
    width: '100%',
    height: '100%'
  },
  containerItemTicketImage: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center'
  },
  containerItemTitle: {
    flex: 0.35
  },
  containerTop: {
    flex: 0.1,
  },
});

const mapStateToProps = ({ AppReducer, DinoTurnReducer, BeaconsReducer, ShopHomeReducer }) => {
  const { dinoTurnInfo, x360Sections, imagesBaseHost, dinoTurnBackground } = AppReducer;
  const { dataDinoTurn, interval, isLoading, isLoadingButton } = DinoTurnReducer;
  const { dateEndUserLocalizated, userIsLocalized } = BeaconsReducer;
  const { shop } = ShopHomeReducer;
  return {
    dinoTurnInfo, x360Sections, imagesBaseHost, dinoTurnBackground,
    dataDinoTurn, interval, isLoading, isLoadingButton,
    dateEndUserLocalizated, userIsLocalized,
    shop
  };
};

const mapStateToPropsAction = {
  apiGetDinoTurn,
  apiPostDinoTurn,
  existsTurnUser,
  intervalEnd,
  intervalStart
};

export default connect(mapStateToProps, mapStateToPropsAction)(DinoTurnContainer);
