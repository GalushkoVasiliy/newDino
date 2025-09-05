import React, {Component} from 'react';
import {FlatList, Image, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import { connect } from 'react-redux';

// Actions
import {
  apiGetNews,
  clearDataNews,
  clearDataNewsDetail,
  getDateTimeNews,
  getNewsImage,
  getNewsPostId,
  getNewsTitle,
  setNewsDataState,
  setUncheckDataFilter
} from 'modules/news/NewsActions';

// Components
import {AsyncImage, Breadcrumb, NoData, Step} from 'components';

// Resources
import {getAsset, localAssets} from 'resources/assets/assets';
import {strings} from 'resources/locales/i18n';
import {Style, Texts} from 'resources/styles';
import {filterOptions} from '../../filters/Atribute';
import {getFilterIsActive} from '../../filters/ManagerFilter';
import ButtonFilterCategories from '../../recipes/components/ButtonFilterCategories';
import Analytics from '../../../services/analytics/Analytics';
import Color from 'resources/values/Color';
import Routing from 'Routing';

const numberRenderItem = 20;
class NewsContainer extends Component {

  state = {
    assets: getAsset(),
    news: [],
    rangeNumber: numberRenderItem,
    numberOfGetNews: 1,
    loading: false
  };

  componentDidMount () {
    this._clearDataNews();
    this._apiGetNews();
  }

  componentDidUpdate(prevProps) {
    if (this.props.dataNews.length !== prevProps.dataNews.length) {
      this.setState({
        news: [],
        rangeNumber: numberRenderItem,
        numberOfGetNews:1,
      });
      this._getMoreNews();
    }
  }

  render() {
    const { isLoadingNews } = this.props;
    const { news } = this.state;

    return (
      <View style={styles.container}>
        {this._renderFilter()}
        <FlatList
          contentContainerStyle={styles.containerFlatList}
          data={news}
          numColumns={2}
          removeClippedSubviews={false}
          showsHorizontalScrollIndicator={false}
          refreshing={isLoadingNews}
          onRefresh={() => this._apiGetNews()}
          keyExtractor={ (item, index) => index.toString() }
          renderItem={({ item, index }) => this._renderItem(item, index)}
          ListEmptyComponent={!isLoadingNews && this._renderEmptyList()}
          onEndReached={() => this._getMoreNews()}
          onEndReachedThreshold={1}
        />
      </View>
    )
  }

  /** PRIVATE METHODS **/
  _apiGetNews = () => {
    this.props.apiGetNews(this.props);
  };

  _clearDataNews = () => {
    this.props.clearDataNews();
  };

  _clearDataNewsDetail = () => {
    this.props.clearDataNewsDetail();
  };

  _deleteAllFilter = () => {
    this.props.setUncheckDataFilter();
  };

  _handleValueChange = (prop, value) => {
    this.props.setNewsDataState({ prop, value });
    Routing.route(Routing.newsDetails, {type: 'push'});
  };

  _getMoreNews(){
    const { dataNews } = this.props;
    const { news, numberOfGetNews, rangeNumber, loading } = this.state;

    if (dataNews.length === 0 || news.length === dataNews.length || loading) {
      return
    }

    this.setState({
      loading: true
    });

    let arrayNewsTmp = [];
    let maxOrderShop = rangeNumber * numberOfGetNews;

    dataNews.map((item, index) => {
      if ( index < maxOrderShop ){
        arrayNewsTmp.push(item)
      }
    });

    this.setState({
      news: arrayNewsTmp,
      numberOfGetNews: numberOfGetNews + 1,
      loading: false
    });
  }

  _onPressBreadCrumb = (tag) => {
    switch (tag) {
      case Routing.home:
        return Routing.route(Routing.home, {type: 'replace'});
    }
  };

  _onPressItem = async (postId, title, storeCode) => {
    this._clearDataNewsDetail();
    this._handleValueChange('idSelectNews', postId);
    await Analytics.AnalyticsEventNewsView(postId, title, storeCode)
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

  _renderFilter = () => {
    const { dataNewsFilter } = this.props;

    console.log(dataNewsFilter, this.props, 'dataNewsFilter ===================1')
    const categoriesIsActive = getFilterIsActive(dataNewsFilter);

    return(
      <ButtonFilterCategories
        ButtonCategoriesEnable={dataNewsFilter.length <= 1}
        categoriesIsActive={categoriesIsActive}
        showDeleteFilter={categoriesIsActive}
        image={this.state.assets['arrow-down']}
        onPress={() => Routing.route(Routing.productsFilters, { type: 'push', option: filterOptions.news })}
        onPressDeleteFilter={()=> this._deleteAllFilter()}
      />
    )
  };

  _renderItem = (item, index) => {
    const { dataNews, imagesBaseHost, imagesPaths, storeCode } = this.props;
    const { blog_path } = imagesPaths;
    const date   = getDateTimeNews(item);
    const image  = getNewsImage(item);
    const postId = getNewsPostId(item);
    const title  = getNewsTitle(item);
    const uri    = `${imagesBaseHost}${blog_path}${image}`;

    return (
      <View style={[
        styles.containerItem,
        {
          flexDirection: 'column',
          marginRight: (index % 2 === 0 && dataNews.length > 1) ? '2%' : 0,
          marginLeft: (index % 2 !== 0 && dataNews.length > 1) ? '2%' : 0
        }
      ]}>
        <TouchableOpacity
          style={styles.containerItemImage}
          onPress={() => this._onPressItem(postId, title, storeCode)}
        >
          <AsyncImage
            style={styles.image}
            source={{ uri: uri }}
            resizeMode={'cover'}
            placeholderColor={Color.white}
            placeholderImage={localAssets.imgPlaceholder}
          />

          <View style={styles.containerDate}>
            <Image
              style={styles.icon}
              source={this.state.assets.clock}
              resizeMode={'contain'}
            />
            <Text style={ [Texts.textSmaller, Texts.textColorWhite] }>
              {date}
            </Text>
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
    flexDirection: 'row',
    alignItems: 'center',
    position: 'absolute',
    bottom: 0,
    right: 0,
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

const mapStateToProps = ({ AppReducer, NewsReducer, UserReducer }) => {
  const { imagesBaseHost, imagesPaths } = AppReducer;
  const { dataNews, dataNewsFilter, isLoadingNews } = NewsReducer;
  const { storeCode } = UserReducer;
  return {
    imagesBaseHost, imagesPaths,
    dataNews, dataNewsFilter, isLoadingNews,
    storeCode
  };
};

const mapStateToPropsAction = {
  apiGetNews,
  clearDataNews,
  clearDataNewsDetail,
  setNewsDataState,
  setUncheckDataFilter
};

export default connect(mapStateToProps, mapStateToPropsAction)(NewsContainer);
