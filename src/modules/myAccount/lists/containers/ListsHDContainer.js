import React, { Component } from 'react';
import {FlatList, StyleSheet, Text, View} from 'react-native';
import {connect} from 'react-redux';

// Actions
import {
  apiGetWishListsHD,
  getWishListId,
  getWishListItemsCount,
  getWishListName,
  getWishListsHDGrouped,
  setListState
} from 'modules/myAccount/lists/ListsActions';

// Components
import {NoData} from 'components';
import ListItem from '../components/ListItem';

// Managers
import {ListType} from '../managers/ListsTypes';

// Resources
import {getAsset} from 'resources/assets/assets';
import {strings} from 'resources/locales/i18n';
import {Style, Texts} from 'resources/styles';
import Color from 'resources/values/Color';
import Routing from 'Routing';


class ListsHDContainer extends Component {

  state = {
    assets: getAsset()
  };

  componentDidMount() {
    this._apiGetWishListsHD();
  }

  render() {
    return (
      <View style={styles.container}>
        {this.renderLists()}
      </View>
    )
  }

  renderLists() {
    const { dataListHD, isLoadingList } = this.props;
    if(dataListHD) {
      const data = getWishListsHDGrouped(dataListHD);
      return (
        <View style={styles.containerLists}>
          {/*this.renderListsTitle()*/}
          <FlatList
            data={data}
            refreshing={isLoadingList}
            onRefresh={this._onFlatListRefresh}
            removeClippedSubviews={true}
            keyExtractor={(item, index) => index.toString()}
            renderItem={({item, index}) => this._renderItemCategory(item, index)}
            ListEmptyComponent={!isLoadingList && this._renderEmptyList}
          />
        </View>
      );
    }
    return (
      <View style={{ flex: 1 }}>
        {this._renderEmptyList()}
      </View>
    )
  }

  renderListsTitle() {
    const { dataListHD } = this.props;

    if (!dataListHD || dataListHD.length === 0) {
      return null;
    }

    return (
      <Text style={ [Texts.title, Texts.textColorPrimary, styles.titleLists] }>
        {strings('title.listsHD', { appName: strings('global.appName') })}
      </Text>
    )
  }

  /** PRIVATE METHODS **/
  _apiGetWishListsHD = () => {
    this.props.apiGetWishListsHD(this.props);
  };

  _handleValueChange = (prop, value) => {
    this.props.setListState({ prop, value });
  };

  _onFlatListRefresh = () => {
    this._apiGetWishListsHD();
  };

  _onPressList = (item) => {
    const wishListId   = getWishListId(item);
    const wishListName = getWishListName(item);
    this._handleValueChange('listSelected', wishListId);
    console.log('listSelected', item);
    Routing.route(Routing.listDetail, { listType: ListType.LISTS_HD, title: wishListName });
  };

  _renderEmptyList = () => {
    return (
      <NoData
        textStyle={ [Texts.textNormal, Texts.alignCenter] }
      >
        {strings('lists.emptyList')}
      </NoData>
    );
  };

  _renderItemCategory = (item) => {
    const category = item.key;
    const data     = item.value;

    return(
      <View style={styles.containerItemCategory}>
        <Text style={ [Texts.title, Texts.textColorPrimary, styles.titleSubLists] }>
          {category}
        </Text>
        <FlatList
          data={data}
          keyExtractor={ (item, index) => index.toString() }
          renderItem={ ({ item, index }) => this._renderItem(data.length, item, index) }
        />
      </View>
    );
  };

  _renderItem = (count, item, index) => {
    const listItemsCount = getWishListItemsCount(item);
    const listName       = getWishListName(item);

    return (
      <ListItem
        containerStyle={{borderBottomWidth: index === count - 1 ? 1 : 0}}
        assets={this.state.assets}
        itemsCount={listItemsCount}
        itemName={listName}
        hideButtons={true}
        onPressItem={() => this._onPressList(item)}
        onPressItemRemove={() => {}}
        onPressItemShare={() => {}}
      />
    )
  };
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Color.graySoft,
    //paddingTop: Style.PADDING,
    //paddingBottom: Style.PADDING,
  },
  containerItemCategory: {
    //paddingTop: Style.PADDING,
    marginTop: Style.PADDING,
    marginBottom: Style.PADDING
  },
  containerLists: {
    //paddingTop: Style.PADDING,
    //paddingBottom: Style.PADDING,
  },
  titleLists: {
    marginLeft: Style.PADDING,
    marginRight: Style.PADDING,
    marginBottom: Style.PADDING,
  },
  titleSubLists: {
    fontWeight: 'normal',
    marginLeft: Style.PADDING,
    marginRight: Style.PADDING,
    marginBottom: Style.PADDING,
  }
});

const mapStateToProps = ({ ListsReducer, UserReducer }) => {
  const { dataListHD, listName, listSelected, error, isLoadingList } = ListsReducer;
  const { accessToken, storeCode } = UserReducer;
  return {
    dataListHD, listName, listSelected, error, isLoadingList,
    accessToken, storeCode
  };
};

const mapStateToPropsActions = {
  apiGetWishListsHD,
  setListState
};

export default connect(mapStateToProps, mapStateToPropsActions)(ListsHDContainer);