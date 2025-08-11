import React, { Component } from 'react';
import {
  FlatList,
  SafeAreaView,
  StyleSheet,
  View
} from 'react-native';
import { connect } from 'react-redux';

// Components

// Resources
import Color from '../../resources/values/Color';
import {getAsset} from '../../resources/assets/assets';
import ItemShopBlackFriday from './components/ItemShopBlackFriday';
import Routing from '../../Routing';
import {setShopState} from '../shop/ShopActions';
import {enterInBlackFriday, setBlackFridayState} from './BlackFridayActions';
import {setSopladeraState} from '../../services/sopladera/SopladeraAction';

class BlackFridayListShopContainer extends Component {

  state = {
    assets: getAsset(),
  };

  render() {
    return(
      <SafeAreaView style={styles.container}>
        <View style={styles.container}>
          {this.renderListShop()}
        </View>
      </SafeAreaView>
    );
  }

  renderListShop() {
    const {dataBlackFridayShopFilter} = this.props;

    return (
      <View>
        <FlatList
          data={dataBlackFridayShopFilter}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({item}) => this.renderItem(item)}
          ListEmptyComponent={this._renderEmptyList()}
        />
      </View>
    )
  }

  renderItem (shop) {
    const { assets } = this.state;
    return(
      <ItemShopBlackFriday
        clock={assets.clock}
        locationPin={assets['location-pin']}
        home={assets.home}
        phone={assets.phone}
        onPress={() => this._onPressMarker(shop)}
        iconSize={iconSize}
        shop={shop}
        onSubmit={() => this._onSubmit(shop)}
      />
    )
  }

  _handleValueChange = (prop, value) => {
    this.props.setShopState({ prop, value });
  };

  _renderEmptyList = () => {
    const {isTheFilterApplied} = this.props;
    if (!isTheFilterApplied) {
      return (<View/>)
    }
  }

  _onPressMarker(marker){
    this._handleValueChange("shopSelect", marker);
    Routing.route(Routing.shopDetails);
  }

  _onSubmit(shop){
    this.props.setBlackFridayState({prop: "shopSelect", value: shop});
    this.props.enterInBlackFriday()
  }
}

const icon = 54;
const iconSize = icon / 3;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Color.white
  },
});

const mapStateToProps = ({ BlackFridayReducer }) => {
  const { dataBlackFridayShopFilter } = BlackFridayReducer;
  return {
    dataBlackFridayShopFilter
  }
};

const mapStateToPropsAction = {
  setShopState,
  setBlackFridayState,
  enterInBlackFriday
};

export default connect(mapStateToProps, mapStateToPropsAction)(BlackFridayListShopContainer);
