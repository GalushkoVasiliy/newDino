import React, { Component } from 'react';
import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  ScrollView,
  View,
} from 'react-native';
import { connect } from 'react-redux';

// Actions
import {
  uncheckDataFilter,
  updateValueOption,
} from '../../filters/FiltersAction';
import { updateProductList } from '../actions/ProductsListActions';

// Components
import ElementOptionsFilter from '../components/ElementOptionsFilter';
import ElementOptionsCategories from '../components/ElementOptionsCategories';

// Managers
import { getFilterIsActive } from '../../filters/ManagerFilter';

// Resources
import { getAsset, localAssets } from 'resources/assets/assets';
import { strings } from 'resources/locales/i18n';
import { Buttons, Style, Texts } from 'resources/styles/index';
import Color from 'resources/values/Color';
import Routing from 'Routing';
import Types from '../../filters/Types';
import TypesRecipes from '../../recipes/Types';
import TypesNews from '../../news/Types';
import { filterOptions } from '../../filters/Atribute';
import { updateRecipeList } from 'modules/recipes/RecipesActions';
import { updateNewsList } from 'modules/news/NewsActions';

class ProductsFiltersContainer extends Component {
  constructor(props) {
    super(props);
    this.state = {
      assets: getAsset(),
    };
  }

  render() {
    return <View style={styles.container}>{this.renderView()}</View>;
  }

  renderView = () => {
    console.log(this.props, 'this.props ===================1')
    const {
      dataBrand,
      dataCategories,
      dataFilter,
      dataOrder,
      dataRecipesFilter,
      dataNewsFilter,
    } = this.props;

    const { option } = this.props?.route?.params;

    let title = '';
    let data = '';
    let type = '';
    let typeUncheckOption = '';
    let list = '';
    let listOrder = '';
    let showButton = false;

    if (option === filterOptions.categories) {
      title = strings('button.categories');
      data = dataCategories;
      type = Types.UPDATE_DATA_CATEGORIES_FILTER;
      typeUncheckOption = Types.UNCHECK_DATA_CATEGORIES_FILTER;
      list = this.renderListCategories(
        title,
        data,
        type,
        typeUncheckOption,
        this.state.assets['arrow-right'],
      );
      showButton = getFilterIsActive(data);
    }

    if (option === filterOptions.filter) {
      title = strings('button.filter');
      data = dataFilter;
      type = Types.UPDATE_DATA_FILTER_FILTER;
      typeUncheckOption = Types.UNCHECK_DATA_FILTER_FILTER;
      list = this.renderList(title, data, type, typeUncheckOption);
      listOrder = this.renderListCategories(
        title,
        dataOrder,
        Types.UPDATE_DATA_FILTER_ORDER,
        typeUncheckOption,
        this.state.assets['arrow-right'],
      );
      showButton = getFilterIsActive(data);
    }

    if (option === filterOptions.brand) {
      title = strings('button.brand');
      data = dataBrand;
      type = Types.UPDATE_DATA_BRAND_FILTER;
      typeUncheckOption = Types.UNCHECK_DATA_BRAND_FILTER;
      list = this.renderList(title, data, type, typeUncheckOption);
      showButton = getFilterIsActive(data);
    }

    if (option === filterOptions.recipes) {
      title = strings('button.categories');
      data = dataRecipesFilter;
      type = TypesRecipes.UPDATE_DATA_RECIPES_FILTER;
      typeUncheckOption = TypesRecipes.UNCHECK_DATA_RECIPES_FILTER;
      list = this.renderListCategories(
        title,
        data,
        type,
        typeUncheckOption,
        this.state.assets['arrow-right'],
      );
      showButton = getFilterIsActive(data);
    }

    if (option === filterOptions.news) {
      title = strings('button.categories');
      data = dataNewsFilter;
      type = TypesNews.UPDATE_DATA_NEWS_FILTER;
      typeUncheckOption = TypesNews.UNCHECK_DATA_NEWS_FILTER;
      list = this.renderListCategories(
        title,
        data,
        type,
        typeUncheckOption,
        this.state.assets['arrow-right'],
      );
      showButton = getFilterIsActive(data);
    }

    console.log('option', option)
    console.log('list of filters', list)


    return (
      <View style={styles.containerMain}>
        <TouchableOpacity
          onPress={() => this._buttonAccept()}
          style={styles.containerCloseButton}>
          <Image source={localAssets.icClose} style={styles.closeButton} />
        </TouchableOpacity>
        {option === filterOptions?.filter ? (
          <ScrollView style={styles.containerFilter}>
            <Text style={Texts.title}>{title}</Text>
            {list}

            <View style={{ height: 20, backgroundColor: 'white' }} />
            <Text style={Texts.title}>{strings('button.orderBy')}</Text>
            {listOrder}
          </ScrollView>
        ) : (
          <>
            <View style={styles.containerTitle}>
              <Text style={Texts.title}>{title}</Text>
            </View>
            {list}
          </>
        )}

        {this.renderButton(typeUncheckOption, showButton)}
      </View>
    );
  };

  renderListCategories = (title, data, type, typeUncheckOption, arrowRight) => {
    return (
      <FlatList
        contentContainerStyle={styles.containerList}
        data={data}
        extraData={this.state}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item, index }) => (
          <ElementOptionsCategories
            title={item.label}
            onPress={() => this._selectCategories(type, data, item, index)}
            image={arrowRight}
            itemIsSelect={item.enable}
          />
        )}
        ListEmptyComponent={this._renderEmptyList}
      />
    );
  };

  renderList = (title, data, type, typeUncheckOption) => (
    <FlatList
      contentContainerStyle={styles.containerList}
      data={data}
      keyExtractor={(item, index) => index.toString()}
      renderItem={({ item, index }) => (
        <ElementOptionsFilter
          title={item.label}
          onPress={() => this._selectOption(type, data, item, index)}
          showImage={item.enable}
        />
      )}
      ListEmptyComponent={this._renderEmptyList}
    />
  );

  renderButton(typeUncheckOption, showButton) {
    const { sopladeraPostcode, postalCode } = this.props;

    let styleButton = showButton
      ? Buttons.buttonPrimary
      : Buttons.buttonWhitePrimaryBorder;
    let styleText = showButton ? Texts.textColorWhite : Texts.textColorPrimary;

    if (sopladeraPostcode === postalCode) {
      if (showButton) {
        styleButton = Buttons.buttonPrimarySopladera;
      } else {
        styleButton = Buttons.buttonWhitePrimarySopalderaBorder;
        styleText = Texts.textColorPrimarySopaldera;
      }
    }

    if (this.props.option !== 0) {
      return (
        <View
        style={[
          Buttons.containerButtonHalfWidth,
          {
            paddingBottom: Style.PADDING2,
            paddingLeft: Style.PADDING,
            paddingRight: Style.PADDING,
            alignItems: 'center',
            width: '100%'
          },
        ]}
        >
          <TouchableOpacity
            onPress={() => this._buttonAccept(typeUncheckOption)}
            style={[
              styleButton,
              {
                justifyContent: 'center',
                alignItems: 'center',
                width: 180
              },
            ]}
          >
            <Text
            style={[
              Buttons.buttonText,
              styleText,
            ]}>{strings('button.continue')}</Text>
          </TouchableOpacity>
        </View>
      );
    }
    return <View />;
  }

  //Render Button Delete Check Filter
  /*renderButton(typeUncheckOption, showButton) {
    if(  showButton ) {
      return(
        <View style={ styles.containerButton }>
          <Button
            title={strings('button.removeFilter')}
            containerViewStyle={Buttons.containerButtonAllWidth}
            textStyle={ [Buttons.buttonText, Texts.textColorRed] }
            buttonStyle={ Buttons.buttonWhiteRedBorder }
            color={Color.black}
            onPress={() => this._buttonRemove(typeUncheckOption)}
          />
        </View>
      )
    }
    return(
      <View/>
    )
  }*/

  _applyFilter = () => {
    const {
      attributes,
      dataBrand,
      dataCategories,
      dataFilter,
      dataParent,
      dataOrder,
      option,
      hasCustomFilters,
    } = this.props;

    if (option === filterOptions.recipes) {
      return this.props.updateRecipeList();
    }

    if (option === filterOptions.news) {
      return this.props.updateNewsList();
    }

    this.props.updateProductList(
      dataParent,
      attributes,
      dataBrand,
      dataCategories,
      dataFilter,
      dataOrder,
      hasCustomFilters,
    );
  };

  _closeModal = () => {
    // Animated.timing(this.state.opacity, {
    //   duration: 300,
    //   toValue: 0,
    // }).start(Routing.pop);
    Routing.pop();
  };

  _buttonAccept = () => {
    this._closeModal();
    this._applyFilter();
  };

  _buttonRemove = type => {
    this._uncheckOption(type);
  };
  _uncheckOption = type => {
    this.props.uncheckDataFilter(type);
  };

  _selectCategories = (type, data, item, index) => {
    this.props.updateValueOption(type, item, index);
    Routing.pop();
    this._applyFilter();
  };

  _selectOption = (type, data, item, index) => {
    this.props.updateValueOption(type, item, index);
  };

  _renderEmptyList = () => {
    return (
      <View style={styles.containerEmptyList}>
        <Text style={[Texts.textNormal, Texts.alignCenter]}>
          {strings('filteringOptions.listClear')}
        </Text>
      </View>
    );
  };
}
const imageSize = 54;
const iconSize = imageSize / 3;
const heightLightBox = Style.DEVICE_HEIGHT;
const styles = StyleSheet.create({
  buttonAccept: {
    flex: 0.2,
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonDelete: {
    flex: 0.2,
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeButton: {
    height: iconSize,
    width: iconSize,
    tintColor: Color.second,
  },
  container: {
    flex: 1,
  },
  containerCloseButton: {
    marginTop: Style.PADDING,
    paddingTop: 10,
    paddingBottom: 10,
    paddingLeft: Style.PADDING,
    paddingRight: Style.PADDING,
    marginLeft: 0,
  },
  containerEmptyList: {
    paddingTop: 10,
    paddingBottom: 10,
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  containerFilter: {
    marginTop: Style.PADDING,
    marginBottom: Style.PADDING,
    paddingLeft: Style.PADDING,
    paddingRight: Style.PADDING,
    flexDirection: 'column',
  },
  containerLine: {
    borderBottomWidth: 2,
    borderBottomColor: Color.grayLine,
  },
  containerList: {
    backgroundColor: Color.white,
    // paddingLeft: Style.PADDING_LESS8,
    // paddingRight: Style.PADDING_LESS8,
  },
  containerMain: {
    // height: heightLightBox,
    // paddingTop: Style.PADDING,
    // paddingBottom: Style.PADDING,
    // paddingRight: 0,
    // justifyContent: 'flex-end',
    backgroundColor: Color.white,
    width: '100%',
    flex: 1, 
  },
  containerButton: {
    paddingRight: Style.PADDING,
  },
  containerSafeArea: {
    // flex: 1,
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    justifyContent: 'flex-end',
    // alignItems: 'center',
    backgroundColor: Color.white,
    marginTop: Style.PADDING_TOP_SAFE_AREA,
  },
  containerTitle: {
    marginTop: Style.PADDING,
    marginBottom: Style.PADDING,
    paddingLeft: Style.PADDING,
    paddingRight: Style.PADDING,
    flexDirection: 'row',
    backgroundColor: Color.white,
  },
  textAccept: {
    fontSize: Style.FONT_SIZE,
    textAlign: 'right',
    alignItems: 'flex-end',
  },
  title: {
    flex: 0.6,
    fontSize: Style.FONT_SIZE,
    paddingLeft: Style.PADDING_LESS8,
  },
});

const mapStateToProps = ({
  AppReducer,
  FiltersReducer,
  ProductsListReducer,
  RecipesReducer,
  NewsReducer,
  UserReducer,
}) => {
  const { attributes, sopladeraPostcode, catalogConfig } = AppReducer;
  const { dataBrand, dataCategories, dataFilter, dataOrder } = FiltersReducer;
  const { dataParent } = ProductsListReducer;
  const { dataRecipesFilter } = RecipesReducer;
  const { dataNewsFilter } = NewsReducer;
  const { postalCode } = UserReducer;
  return {
    attributes,
    sopladeraPostcode,
    dataBrand,
    dataCategories,
    dataFilter,
    dataParent,
    dataOrder,
    dataRecipesFilter,
    dataNewsFilter,
    postalCode,
    hasCustomFilters: catalogConfig?.is_active,
  };
};

const mapStateToPropsAction = {
  updateValueOption,
  updateProductList,
  uncheckDataFilter,
  updateRecipeList,
  updateNewsList,
};

export default connect(
  mapStateToProps,
  mapStateToPropsAction,
)(ProductsFiltersContainer);
