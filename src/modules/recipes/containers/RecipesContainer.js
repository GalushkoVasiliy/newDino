import React, {Component} from 'react';
import {FlatList, Image, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {connect} from 'react-redux';

// Actions
import {
  apiGetRecipes,
  clearDataRecipes,
  getDateTimeRecipes,
  getRecipesImage,
  getRecipesPostId,
  getRecipesTime,
  getRecipesTitle,
  setRecipesDataState,
  setUncheckDataFilter
} from 'modules/recipes/RecipesActions';

// Components
import {AsyncImage, Breadcrumb, NoData, Step} from 'components';

// Resources
import {getAsset, localAssets} from 'resources/assets/assets';
import {strings} from 'resources/locales/i18n';
import {Buttons, Style, Texts} from 'resources/styles';
import Color from 'resources/values/Color';
import Routing from 'Routing';
import ButtonFilterCategories from '../components/ButtonFilterCategories';
import {filterOptions} from '../../filters/Atribute';
import {getFilterIsActive} from '../../filters/ManagerFilter';
import Analytics from '../../../services/analytics/Analytics';


class RecipesContainer extends Component {

  state = {
    assets: getAsset()
  };

  async componentDidMount () {
    this._clearDataRecipes();
    this._apiGetRecipes();
  }

  render() {
    const { dataRecipes, isLoadingRecipes } = this.props;

    return (
      <View style={styles.container}>
        <Breadcrumb
          step={Step.ONE}
          onPressHome={() => this._onPressBreadCrumb(Routing.home)}
          onPressTitleMiddle={null}
          titleMiddle={strings('title.recipes')}
        />
        <Text style={[ Texts.title, Texts.alignLeft, styles.textTitle]}>
          {strings('title.recipes')}
        </Text>

        {this._renderFilter()}

        <FlatList
          contentContainerStyle={styles.containerFlatList}
          data={dataRecipes}
          numColumns={2}
          removeClippedSubviews
          showsHorizontalScrollIndicator={false}
          showsVerticalScrollIndicator={false}
          refreshing={isLoadingRecipes}
          onRefresh={() => this._apiGetRecipes()}
          keyExtractor={ (item, index) => index.toString() }
          renderItem={({ item, index }) => this._renderItem(item, index)}
          ListEmptyComponent={!isLoadingRecipes && this._renderEmptyList()}
        />
      </View>
    )
  }

  /** PRIVATE METHODS **/
  _apiGetRecipes = () => {
    this.props.apiGetRecipes(this.props);
  };

  _clearDataRecipes = () => {
    this.props.clearDataRecipes();
  };

  _deleteAllFilter = () => {
    this.props.setUncheckDataFilter();
  };

  _handleValueChange = (prop, value) => {
    this.props.setRecipesDataState({ prop, value });
    Routing.route(Routing.recipesDetails, {type: 'push'});
  };

  _onPressBreadCrumb = (tag) => {
    switch (tag) {
      case Routing.home:
        return Routing.route(Routing.home, {type: 'replace'});
    }
  };

  _onPressItem = async (postId, title, storeCode) => {
    await this._handleValueChange('idSelectRecipes', postId);
    await Analytics.AnalyticsEventRecipeView(postId, title, storeCode)
  };

  _renderFilter = () => {
    const { dataRecipesFilter } = this.props;
    const categoriesIsActive = getFilterIsActive(dataRecipesFilter);

    return(
      <ButtonFilterCategories
        ButtonCategoriesEnable={dataRecipesFilter.length <= 1}
        categoriesIsActive={categoriesIsActive}
        showDeleteFilter={categoriesIsActive}
        image={this.state.assets['arrow-down']}
        onPress={() => Routing.route(Routing.productsFilters, { type: 'push', option: filterOptions.recipes })}
        onPressDeleteFilter={()=> this._deleteAllFilter()}
      />
    )
  };

  _renderEmptyList = () => {
    return (
      <NoData
        textStyle={ [Texts.textNormal, Texts.alignCenter] }
      >
        {strings('news.emptyList')}
      </NoData>
    );
  };

  _renderItem = (item, index) => {
    const { dataRecipes, imagesBaseHost, imagesPaths, storeCode } = this.props;
    const { blog_path } = imagesPaths;
    const date   = getDateTimeRecipes(item);
    const image  = getRecipesImage(item);
    const postId = getRecipesPostId(item);
    const title  = getRecipesTitle(item);
    const time   = getRecipesTime(item);
    const uri    = image ? { uri:`${imagesBaseHost}${blog_path}${image}`} : '';

    return (
      <View style={[
        styles.containerItem,
        {
          flexDirection: 'column',
          marginRight: (index % 2 === 0 && dataRecipes.length > 1) ? '2%' : 0,
          marginLeft: (index % 2 !== 0 && dataRecipes.length > 1) ? '2%' : 0
        }
      ]}>
        <TouchableOpacity
          style={styles.containerItemImage}
          onPress={() => this._onPressItem(postId, title, storeCode)}
        >
          <AsyncImage
            style={styles.image}
            source={uri}
            resizeMode={'cover'}
            placeholderColor={Color.white}
            placeholderImage={localAssets.imgPlaceholder}
          />

          <View style={styles.containerDate}>
            {time ?
            <View style={{flexDirection: 'row', paddingBottom: Style.PADDING_LESS3}}>
              <Image
                style={styles.icon}
                source={this.state.assets.hourglass}
                resizeMode={'contain'}
              />
              <Text style={ [Texts.textSmaller, Texts.textColorWhite] }>
                { strings('recipes.min', {min: time}) }
              </Text>
            </View>
              :
            <View/>
            }

            <View style={{flexDirection: 'row'}}>
              <Image
                style={styles.icon}
                source={this.state.assets.clock}
                resizeMode={'contain'}
              />
              <Text style={ [Texts.textSmaller, Texts.textColorWhite] }>
                {date}
              </Text>
            </View>
          </View>
        </TouchableOpacity>

        {/* Title */}
        <View style={styles.containerItemTitle}>
          <Text style={ [Texts.textNormal, Texts.textColorPrimary, {fontWeight: 'bold'}] } numberOfLines={3}>
            {title}
          </Text>
        </View>
      </View>
    )
  };
}

const iconSize = Style.FONT_SIZE_SMALL;
const itemSize = Style.DEVICE_WIDTH / 1.2;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Color.white,
  },
  containerDate: {
    //flexDirection: 'row',
    alignItems: 'flex-start',
    position: 'absolute',
    bottom: 0,
    //right: 0,
    left: 0,
    padding: Style.PADDING_LESS6,
  },
  containerFlatList: {
    paddingLeft: Style.PADDING_LESS8,
    paddingRight: Style.PADDING_LESS8,
    paddingBottom: Style.PADDING,
  },
  containerItem: {
    width: '48%',
    height: itemSize,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: Style.PADDING,
  },
  containerItemImage: {
    flex: 0.8,
    width: '100%',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: Color.lightGrey,
  },
  containerItemTitle: {
    flex: 0.2,
    paddingTop: Style.PADDING_LESS4
  },
  icon: {
    width: iconSize,
    height: iconSize,
    tintColor: Color.white,
    marginRight: Style.PADDING_LESS2
  },
  image: {
    width: '100%',
    height: '100%',
    borderRadius: 10,
    overflow: 'hidden'
  },
  textTitle: {
    color: Color.second,
    paddingLeft: Style.PADDING_LESS8,
    paddingRight: Style.PADDING_LESS8,
  }
});

const mapStateToProps = ({ AppReducer, RecipesReducer, UserReducer }) => {
  const { imagesBaseHost, imagesPaths } = AppReducer;
  const { dataRecipes, isLoadingRecipes, dataRecipesFilter } = RecipesReducer;
  const { storeCode } = UserReducer;
  return {
    imagesBaseHost, imagesPaths,
    dataRecipes, isLoadingRecipes, dataRecipesFilter,
    storeCode
  };
};

const mapStateToPropsAction = {
  apiGetRecipes,
  clearDataRecipes,
  setRecipesDataState,
  setUncheckDataFilter
};

export default connect(mapStateToProps, mapStateToPropsAction)(RecipesContainer);

