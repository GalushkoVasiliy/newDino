import React, { Component } from 'react';
import {
  FlatList,
  StyleSheet,
  Text,
  View
} from 'react-native';

// Components
import { NoData } from '../../components';

// Resources
import { strings } from '../../resources/locales/i18n';
import { Style, Texts } from '../../resources/styles';
import Color from '../../resources/values/Color';

//TODO EXAMPLE DATA
const data = [
  {
    "id": 0,
    "title": "Lorem ipsum",
    "description": "Lorem ipson dolor sit amet, conectetur adipiscing elit. Maeceans eget interdum"
  },
  {
    "id": 1,
    "title": "Lorem ipsum",
    "description": "Lorem ipson dolor sit amet, conectetur adipiscing elit. Maeceans eget interdum"
  },
  {
    "id": 2,
    "title": "Lorem ipsum",
    "description": "Lorem ipson dolor sit amet, conectetur adipiscing elit. Maeceans eget interdum"
  }
];

class NotificationsContainer extends Component {

  render() {
    return (
      <View style={styles.container}>
        <FlatList
          data={data}
          removeClippedSubviews={true}
          keyExtractor={item => item.id.toString()}
          renderItem={ ({ item, index }) => this._renderItem(item, index) }
          ListEmptyComponent={this._renderEmptyList}
        />
      </View>
    );
  }

  /** PRIVATE METHODS **/
  _renderEmptyList = () => {
    return (
      <NoData
        textStyle={ [Texts.textNormal, Texts.alignCenter] }
      >
        {strings('notifications.emptyList')}
      </NoData>
    );
  };

  _renderItem = (item) => {
    return (
      <View style={styles.containerItem}>
        <Text style={Texts.titleSmallGray}>
          {item.title}
        </Text>
        <Text style={Texts.textNormal}>
          {item.description}
        </Text>
      </View>
    );
  };
}

const itemHeight = 80;
const lineWidth  = 0.5;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    borderTopColor: Color.grayLine,
    borderTopWidth: lineWidth
  },
  containerItem: {
    justifyContent: 'center',
    height: itemHeight,
    borderBottomColor: Color.grayLine,
    borderBottomWidth: lineWidth,
    paddingLeft: Style.PADDING,
    paddingRight: Style.PADDING
  }
});

export default NotificationsContainer;