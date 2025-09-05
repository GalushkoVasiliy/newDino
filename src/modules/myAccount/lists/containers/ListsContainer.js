import React, { Component } from 'react';
import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { connect } from 'react-redux';
import { Button } from 'react-native-elements';
// import Icon from 'react-native-vector-icons/SimpleLineIcons';
import { SimpleLineIcons } from '@react-native-vector-icons/simple-line-icons';

// Actions
import {
  apiDelWishList,
  apiGetWishLists,
  getWishListId,
  getWishListItemsCount,
  getWishListName,
  getWishListSubscribed,
  setListState,
} from 'modules/myAccount/lists/ListsActions';

// Components
import ListItem from '../components/ListItem';

// Managers
import { ListType } from '../managers/ListsTypes';
import DialogManager from 'utils/managers/DialogManager';

// Resources
import { getAsset, localAssets } from 'resources/assets/assets';
import { strings } from 'resources/locales/i18n';
import { Buttons, Style, Texts } from 'resources/styles/index';
import Color from 'resources/values/Color';
import Routing from 'Routing';

class ListsContainer extends Component {
  state = {
    assets: getAsset(),
  };

  componentDidMount() {
    const { accessToken } = this.props;

    if (accessToken) {
      this._apiGetWishLists();
    }
  }

  render() {
    return (
      <ScrollView style={styles.container}>
        {this.renderLists()}
        {this.renderLine()}
        {this.renderListsHD()}
        {this.renderRecipes()}
      </ScrollView>
    );
  }

  renderLine() {
    return <View style={styles.containerLine} />;
  }

  renderLists() {
    const { dataList, isLoadingList } = this.props;
    const flex = dataList && dataList.length > 0 ? { flex: 1 } : { flex: 0 };

    return (
      <View style={[styles.containerLists, flex]}>
        {this.renderListsTitle()}
        <FlatList
          data={dataList}
          refreshing={isLoadingList}
          onRefresh={this._onFlatListRefresh}
          removeClippedSubviews={true}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({ item, index }) => this._renderItem(item, index)}
          ListEmptyComponent={!isLoadingList && this._renderEmptyList}
        />
      </View>
    );
  }

  renderListsHD() {
    return (
      <View style={styles.containerListsHD}>
        {/* Content */}
        <View style={styles.containerEmptyListsHD}>
          <View style={styles.containerEmptyListsImage}>
            <Image
              style={styles.image}
              source={localAssets.imgDinoHead}
              resizeMode={'contain'}
            />
          </View>
          <View style={styles.containerEmptyListsText}>
            <Text style={[Texts.textNormal, Texts.textColorGray]}>
              {strings('lists.listHD')}
            </Text>
          </View>
        </View>
        {/* Button */}
        <TouchableOpacity
          onPress={() => this._onPressListsHD()}
          style={[
            Buttons.containerButtonAllWidth,
            Buttons.buttonWhitePrimaryBorder,
            { marginTop: Style.PADDING, alignItems: 'center', justifyContent: 'center' },
          ]}>
          <Text style={[Texts.textColorPrimary, styles.textButton]}>
            {strings('button.listsHD', {
              appName: strings('global.appName'),
            })}
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

  renderListsTitle() {
    const { dataList } = this.props;

    if (!dataList || dataList.length === 0) {
      return null;
    }

    return (
      <Text style={[Texts.title, Texts.textColorPrimary, styles.titleLists]}>
        {strings('title.myLists')}
      </Text>
    );
  }

  renderRecipes() {
    return (
      <View style={styles.containerListsHD}>
        {/* Content */}
        <View style={styles.containerEmptyListsHD}>
          <View style={styles.containerEmptyListsImage}>
            <Image
              style={styles.image}
              source={localAssets.imgRecipesList}
              resizeMode={'contain'}
            />
          </View>
          <View style={styles.containerEmptyListsText}>
            <Text style={[Texts.textNormal, Texts.textColorGray]}>
              {strings('lists.listRecipes')}
            </Text>
          </View>
        </View>
        {/* Button */}
        <TouchableOpacity
          onPress={() => this._onPressRecipes()}
          style={[
            Buttons.containerButtonAllWidth,
            Buttons.buttonWhitePrimaryBorder,
            { marginTop: Style.PADDING, alignItems: 'center', justifyContent: 'center' },
          ]}>
          <Text style={[Texts.textColorPrimary, styles.textButton]}>
            {strings('drawer.recipes')}
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

  /** PRIVATE METHODS **/
  _apiDelWishList = wishListId => {
    this.props.apiDelWishList(this.props, wishListId);
  };

  _apiGetWishLists = () => {
    this.props.apiGetWishLists(this.props);
  };

  _handleValueChange = (prop, value) => {
    this.props.setListState({ prop, value });
  };

  _onFlatListRefresh = () => {
    this._apiGetWishLists();
  };

  _onPressList = item => {
    const wishListName = getWishListName(item);
    this._setListSelected(item);
    Routing.route(Routing.listDetail, {
      listType: ListType.LISTS_USER,
      title: wishListName,
    });
  };

  _onPressListRemove = item => {
    DialogManager.singleAlertTwoButtons(
      strings('title.removeList'),
      strings('lists.messageRemoveList'),
      strings('button.cancel'),
      strings('button.accept'),
      () => {},
      () => {
        const wishListId = getWishListId(item);
        this._apiDelWishList(wishListId);
      },
    );
  };

  _onPressListShare = item => {
    this._setListSelected(item);
    this._handleValueChange('error', null);
    Routing.route(Routing.listShare);
  };

  _onPressListsHD = () => {
    Routing.route(Routing.listsHD);
  };

  _onPressRecipes = () => {
    Routing.route(Routing.recipes);
  };

  _onPressSubscribeList = item => {
    this._setListSelected(item);
    Routing.route(Routing.lightBoxSubscribeList);
  };

  _renderEmptyList = () => {
    const icon = (
      <SimpleLineIcons
        name={'options-vertical'}
        color={Color.second}
        size={Style.FONT_SIZE}
      />
    );
    const text1 = strings('lists.emptyListOne');
    const text2 = strings('lists.emptyListTwo');

    return (
      <View style={styles.containerEmptyLists}>
        <View style={styles.containerEmptyListsImage}>
          <Image
            style={styles.image}
            source={localAssets.imgCartEmpty}
            resizeMode={'contain'}
          />
        </View>
        <View style={styles.containerEmptyListsText}>
          <Text style={[Texts.textNormal, Texts.textColorGray]}>
            {text1}
            {icon}
            {text2}
          </Text>
        </View>
      </View>
    );
  };

  _renderItem = (item, index) => {
    const listItemsCount = getWishListItemsCount(item);
    const listName = getWishListName(item);
    const listSubscribed = getWishListSubscribed(item);

    return (
      <ListItem
        containerStyle={{ borderTopWidth: index === 0 ? 0 : 1 }}
        assets={this.state.assets}
        itemsCount={listItemsCount}
        itemName={listName}
        itemSubscribed={listSubscribed}
        onPressItem={() => this._onPressList(item)}
        onPressItemRemove={() => this._onPressListRemove(item)}
        onPressItemShare={() => this._onPressListShare(item)}
        onPressItemSubscribe={() => this._onPressSubscribeList(item)}
      />
    );
  };

  _setListSelected = item => {
    const wishListId = getWishListId(item);
    this._handleValueChange('listSelected', wishListId);
  };
}

const imageSize = 60;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: Style.PADDING,
    paddingBottom: Style.PADDING,
    backgroundColor: Color.white,
  },
  containerEmptyLists: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: Style.PADDING,
    paddingRight: Style.PADDING,
  },
  containerEmptyListsHD: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  containerEmptyListsImage: {
    flex: 0.25,
    height: imageSize,
  },
  containerEmptyListsText: {
    flex: 0.75,
    marginLeft: Style.PADDING,
  },
  containerLine: {
    height: 1,
    backgroundColor: Color.lightGrey,
    margin: Style.PADDING,
  },
  containerLists: {
    paddingTop: Style.PADDING,
    paddingBottom: Style.PADDING,
  },
  containerListsHD: {
    padding: Style.PADDING,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  textButton: {
    fontWeight: 'bold',
  },
  title: {
    fontSize: Style.FONT_SIZE_TITLE,
    fontWeight: 'bold',
    color: Color.primaryText,
  },
  titleLists: {
    marginLeft: Style.PADDING,
    marginRight: Style.PADDING,
    marginBottom: Style.PADDING,
  },
});

const mapStateToProps = ({ ListsReducer, UserReducer }) => {
  const { dataList, listName, error, isLoadingList } = ListsReducer;
  const { accessToken, storeCode } = UserReducer;
  return {
    dataList,
    listName,
    error,
    isLoadingList,
    accessToken,
    storeCode,
  };
};

const mapStateToPropsActions = {
  apiDelWishList,
  apiGetWishLists,
  setListState,
};

export default connect(mapStateToProps, mapStateToPropsActions)(ListsContainer);
