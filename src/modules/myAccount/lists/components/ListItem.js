import React from 'react';
import {
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
// Resources
import {Style, Texts} from '../../../../resources/styles';
import Color from '../../../../resources/values/Color';


const ListItem = (props) => {
  const { containerStyle, itemsCount, itemName, onPressItem } = props;

  return(
    <View style={ [styles.containerItem, containerStyle] } >
      <TouchableOpacity
        style={styles.containerItemList}
        onPress={onPressItem}
        disabled={(!itemsCount || itemsCount === '0')}
      >
        {/* List items count */}
        <View style={styles.containerItemCount}>
          <Text style={ [Texts.textSmall, Texts.textColorWhite] }>
            {itemsCount}
          </Text>
        </View>
        {/* List name */}
        <View style={styles.containerItemName}>
          <Text style={ [Texts.textNormal, Texts.textColorPrimary] }>
            {itemName}
          </Text>
        </View>
      </TouchableOpacity>
      {/* List actions */}
      {renderActionsButtons(props)}
    </View>
  );
};

const renderActionsButtons = (props) => {
  const { assets, hideButtons, itemSubscribed, onPressItemRemove, onPressItemShare, onPressItemSubscribe } = props;

  if (hideButtons) {
    return null;
  }

  return (
    <View style={styles.containerItemActions}>
      <TouchableOpacity
        style={[styles.containerItemButton, itemSubscribed ? {backgroundColor: 'green'} : null]}
        onPress={onPressItemSubscribe}
      >
        <Image
          style={[styles.image, itemSubscribed ? {tintColor: 'white'} : null]}
          source={assets.calendar}
          resizeMode={'center'}
        />
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.containerItemButton}
        onPress={onPressItemRemove}
      >
        <Image
          style={styles.image}
          source={assets.trash}
          resizeMode={'center'}
        />
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.containerItemButton}
        onPress={onPressItemShare}
      >
        <Image
          style={styles.image}
          source={assets.share}
          resizeMode={'center'}
        />
      </TouchableOpacity>
    </View>
  );
};

ListItem.defaultProps = {
  hideButtons: false
};

const itemSize   = 50;
const itemButton = itemSize / 1.5;
const styles = StyleSheet.create({
  containerItem: {
    flex: 1,
    height: itemSize,
    flexDirection: 'row',
    borderTopWidth: 1,
    borderColor: Color.lightGrey,
    marginLeft: Style.PADDING,
    marginRight: Style.PADDING,
  },
  containerItemActions: {
    flex: 0.40,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  containerItemButton: {
    flex: 0.4,
    height: itemButton,
    width: itemButton,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: Color.lightGrey,
    borderRadius: 8,
    backgroundColor: Color.white,
    marginLeft: Style.PADDING_LESS2,
    marginRight: Style.PADDING_LESS2,
  },
  containerItemCount: {
    height: itemButton,
    width: itemButton,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Color.primary,
    borderRadius: itemSize,
  },
  containerItemList: {
    flex: 0.60,
    flexDirection: 'row',
    alignItems: 'center',
  },
  containerItemName: {
    justifyContent: 'center',
    paddingLeft: Style.PADDING_LESS5,
    paddingRight: Style.PADDING_LESS5
  },
  image: {
    width: '100%',
    height: '100%',
    tintColor: Color.primary
  },
});

export default ListItem;