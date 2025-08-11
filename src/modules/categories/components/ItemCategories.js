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


const ItemCategories = (props) => {
  const {
    containerStyle, textStyle, item, arrowDown, arrowRight, defaultImage, iconsBaseHost, indexDad, idCategorySelect,
    showChildren, disabled, onPress, blackFridayStore
  } = props;
  const image = `${iconsBaseHost}${item.icon}`;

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

        <Image
          style={styles.icon}
          source={ showChildren ? arrowDown : arrowRight }
          resizeMode={'center'}
        />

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

  return(
    <TouchableOpacity
      style={styles.containerChildren}
      onPress={() => onPress(item, index, true)}>

      <Text style={[styles.textChildren, { color : item.category_id === idCategorySelect ? Color.primary : Color.primaryText }]}>
        {item.name}
      </Text>

      <Image
        style={styles.icon}
        source={arrowRight}
        resizeMode={'center'}
      />

      { /*
        idCategorySelect === item.category_id
          ?
          : <View style={styles.iconNone}/>
      */}
    </TouchableOpacity>
  )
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
