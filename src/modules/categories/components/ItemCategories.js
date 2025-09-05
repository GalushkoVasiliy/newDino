import React from 'react';
import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
// Components
import {AsyncImage} from '../../../components';

// Resources
import Color from '../../../resources/values/Color';
import {Style} from '../../../resources/styles';
import { SimpleLineIcons } from '@react-native-vector-icons/simple-line-icons';


const ItemCategories = (props) => {
  const {
    containerStyle, textStyle, item, arrowDown, arrowRight, defaultImage, iconsBaseHost, indexDad, idCategorySelect,
    showChildren, disabled, onPress, blackFridayStore
  } = props;
  const image = `${iconsBaseHost}${item.icon}`;
  
  // Debug logging for icon URL construction
  console.log('=== ItemCategories DEBUG ===');
  console.log('item:', item);
  console.log('iconsBaseHost:', iconsBaseHost);
  console.log('item.icon:', item.icon);
  console.log('Final image URL:', image);
  console.log('iconsBaseHost type:', typeof iconsBaseHost);
  console.log('iconsBaseHost length:', iconsBaseHost ? iconsBaseHost.length : 'undefined');
  console.log('item.icon type:', typeof item.icon);
  console.log('item.icon length:', item.icon ? item.icon.length : 'undefined');

  return (
    <View
      style={ showChildren ? styles.containerWhitChildren : [styles.container, containerStyle] }
    >
      <TouchableOpacity
        style={styles.containerRow}
        onPress={ () => onPress(item, indexDad, false) }
        disabled={disabled}
      >
        <AsyncImage
          style={styles.image}
          source={{uri: image}}
          resizeMode={'contain'}
          placeholderColor={Color.white}
          placeholderImage={defaultImage}
        />

        <Text style={[styles.text, textStyle]}>
          {item.name}
        </Text>

        <SimpleLineIcons name={showChildren ? 'arrow-down' : 'arrow-right'} color={Color.primaryText} size={25} />

      </TouchableOpacity>

      {
        item.children && showChildren && item.children.length > 0
        ? <FlatList
            extraData={idCategorySelect}
            data={item.children}
            keyExtractor={item => item.category_id}
            renderItem={({item, index}) => renderChildren(item, index, onPress, iconsBaseHost, arrowRight, idCategorySelect)}
          />
        : <View/>
      }
    </View>
  )
};

const renderChildren = (item, index, onPress, iconsBaseHost, arrowRight, idCategorySelect) => {
  const image = `${iconsBaseHost}${item.icon}`;
  
  // Debug logging for children icon URL construction
  console.log('=== renderChildren DEBUG ===');
  console.log('child item:', item);
  console.log('iconsBaseHost:', iconsBaseHost);
  console.log('child item.icon:', item.icon);
  console.log('Final child image URL:', image);
  
  return (
    <TouchableOpacity
      style={styles.containerChildren}
      onPress={ () => onPress(item, index, true) }
    >
      {/* <AsyncImage
        style={styles.image}
        source={{uri: image}}
        resizeMode={'contain'}
        placeholderColor={Color.white}
        placeholderImage={defaultImage}
      /> */}

      <Text style={styles.text}>
        {item.name}
      </Text>

      <SimpleLineIcons name={'arrow-right'} color={Color.primaryText} size={25} />

    </TouchableOpacity>
  );
};

const itemHeight    = 40;
const iconArrowSize = Style.ICON_SIZE;
const iconCategoriesSize =  Style.ICON_SIZE + 10;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    height: itemHeight,
    margin: Style.PADDING,
    marginBottom: 0,
    marginTop: 0,
  },
  containerWhitChildren: {
    flex: 1,
    justifyContent: 'center',
    margin: Style.PADDING,
    marginBottom: 0,
    marginTop: 0
  },
  containerChildren: {
    flex: 1,
    height: itemHeight,
    paddingLeft: Style.PADDING2,
    flexDirection: 'row',
    alignItems: 'center',
  },
  containerRow:{
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 0,
    width: '100%',
  },
  image: {
    width: iconCategoriesSize,
    height: iconCategoriesSize,
  },
  icon: {
    width: iconArrowSize,
    height: iconArrowSize,
    tintColor: Color.grayLine,
    marginRight: Style.PADDING_LESS1
  },
  iconNone: {
    width: iconArrowSize,
    height: iconArrowSize,
    marginRight: Style.PADDING_LESS1
  },
  text: {
    flex: 1,
    color: Color.primary,
    fontSize: Style.FONT_SIZE,
    fontWeight: '800',
    marginLeft: Style.PADDING_LESS8
  },
  textChildren: {
    flex: 1,
    color: Color.primaryText,
    fontSize: Style.FONT_SIZE,
    fontWeight: '800',
    marginLeft: Style.PADDING_LESS8
  },
});

export default ItemCategories
