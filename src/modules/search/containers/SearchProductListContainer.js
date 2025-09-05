import React, { Component } from 'react';
import {
  Image,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
// import Icon from 'react-native-vector-icons/SimpleLineIcons';
import { SimpleLineIcons } from '@react-native-vector-icons/simple-line-icons';

import { SearchBar } from 'react-native-elements';

// Resources
import {localAssets} from '@assets/assets';
import {Search, Style} from '../../../resources/styles';
import Color from '../../../resources/values/Color';
import Routing from '../../../Routing';


class SearchProductListContainer extends Component {

  render() {
    return (
      <View>
        {this.renderSearchBar()}
      </View>
    );
  }

  renderSearchBar() {
    const {search, changeSearch, clearSearch, onPress, placeholder} = this.props;
    return (
      <View style={styles.container}>
        <View style={styles.containerSearch}>
          <View style={styles.containerIcon}>
            <SimpleLineIcons
              size={iconSize}
              style={Search.iconSearch}
              name={'magnifier'}
              color={Color.second}
            />
          </View>
          <SearchBar
            textInputRef='search'
            returnKeyType='search'
            placeholder={placeholder}
            value={search}
            autoCorrect={false}
            containerStyle={ [Search.containerSearch, styles.containerSearchBar]}
            inputStyle={Search.inputSearch}
            clearIcon={{ style: Search.iconDelete, size: 50 }}
            onChangeText={(textInput) => changeSearch(textInput)}
            onClear={() => clearSearch()}
            onSubmitEditing={onPress}
            noIcon
          />
        </View>
        <View style={styles.containerVerticalLine}/>
        <View style={styles.containerScanButton}>
          <TouchableOpacity
            style={styles.containerImage}
            onPress={() =>
              Routing.route(Routing.scan,
              {
                modalInfo: false,
                isProduct: true
              })}
          >
            <Image
              style={styles.image}
              source={localAssets.icBarcode}
              resizeMode={'contain'}
            />
          </TouchableOpacity>
        </View>
      </View>
    );
  }
}

const iconSize = Style.ICON_SIZE;
const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderColor: Color.lightGrey,
  },
  containerIcon: {
    flex: 0.1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingLeft: Style.PADDING_LESS5
  },
  containerImage: {
    justifyContent: 'center',
    alignItems: 'center'
  },
  containerSearch: {
    flex: 0.85,
    flexDirection: 'row',
    justifyContent: 'center'
  },
  containerSearchBar: {
    flex: 0.9,
    height: '100%',
    width: '100%',
  },
  containerScanButton: {
    flex: 0.15,
    justifyContent: 'center',
  },
  containerVerticalLine: {
    width: 1,
    height: '60%',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Color.lightGrey,
  },
  image: {
    width: iconSize,
    height: iconSize,
    tintColor: Color.second
  }
});

export default (SearchProductListContainer);

