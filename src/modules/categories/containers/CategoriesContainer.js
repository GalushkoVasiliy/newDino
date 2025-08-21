import React, { Component } from 'react';
import {FlatList, StyleSheet, View, ScrollView} from 'react-native';
import { connect } from 'react-redux';

// Actions
import {setCmsState} from 'modules/cms/CmsActions';
import {
  clearDataCategories,
  setDataCategories,
  setDataParentCategories,
  onClickBack,
  onClickOption,
} from '../CategoriesActions';
import {setUserLogout} from 'services/user/UserAction';

// Components
import {Loading, NoData} from 'components';
import ItemCategories from '../components/ItemCategories';
import HeaderDrawer from '../components/HeaderDrawer';

// Resources
import {getAsset, localAssets} from 'resources/assets/assets';
import {strings} from 'resources/locales/i18n';
import {Style, Texts} from 'resources/styles';
import Color from 'resources/values/Color';


class CategoriesContainer extends Component {

  state = {
    assets: getAsset(),
  };

  async componentDidMount() {
    try {
      const assets = await getAsset();
      this.setState({ assets });
      console.log('Categories assets loaded successfully:', Object.keys(assets));
    } catch (error) {
      console.error('Error loading categories assets:', error);
    }
  }

  render() {
    const { isLoading } = this.props;

    return(
      <View style={styles.containerContent}>
        <HeaderDrawer/>

        {isLoading ?
          <Loading transparent={true} visible={isLoading}/>
          :
          <ScrollView contentContainerStyle={{paddingBottom: Style.PADDING}}>
          {this.renderCategories()}

        </ScrollView>
        }
      </View>
    );
  }

  renderCategories () {
    const { data, isLoading, showCategories, iconsBaseHost, idCategorySelect } = this.props;
    const { assets } = this.state;

    return(
      <View pointerEvents={isLoading ? 'none' : 'auto'}>
        <FlatList
          contentContainerStyle={[ styles.containerFlatList, data && data.length ? null : { justifyContent: 'center'} ]}
          extraData={idCategorySelect}
          data={data}
          keyExtractor={item => item.category_id}
          renderItem={({ item, index }) =>
            <ItemCategories
              item={item}
              indexDad={index}
              showChildren={showCategories ? showCategories[index] : false}
              iconsBaseHost={iconsBaseHost}
              onPress={ (item, indexDad, isChildren) => this._onClickOption(item, indexDad, isChildren) }
              defaultImage={localAssets.icDefaultCategory}
              arrowDown={assets['arrow-down']}
              arrowRight={assets['arrow-right']}
              idCategorySelect={idCategorySelect}
            /> }
          ListEmptyComponent={!isLoading && this._renderEmptyList}
        />
      </View>
    )
  }

  /** PRIVATE METHODS **/

  _onClickOption = (item, index, isChildren) =>{
    this.props.onClickOption(item, index, isChildren);
  };

  _renderEmptyList = () => {
    return (
      <NoData
        textStyle={ [Texts.textNormal, Texts.alignCenter] }
      >
        {strings('home.emptyList')}
      </NoData>
    );
  };
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginBottom: 0,
    marginTop: 0,
  },
  containerContent: {
    flex: 1,
  },
  containerFlatList: {
    paddingTop: Style.PADDING_LESS8,
    paddingBottom: 0,
  },
  containerSeparator: {
    height: 1,
    margin: Style.PADDING,
    marginBottom: 0,
    backgroundColor: Color.gray
  }
});

const mapStateToProps = ({ CategoriesReducer, AppReducer, UserReducer }) => {
  const { data, dataParent, title, idCategorySelect, isLoading, secondLevelCategories, showCategories  } = CategoriesReducer;
  const { iconsBaseHost, enableRegister } = AppReducer;
  const { accessToken, postalCode } = UserReducer;
  
  // Debug logging for icons configuration
  console.log('=== CategoriesContainer mapStateToProps DEBUG ===');
  console.log('AppReducer:', AppReducer);
  console.log('iconsBaseHost:', iconsBaseHost);
  console.log('iconsBaseHost type:', typeof iconsBaseHost);
  console.log('iconsBaseHost length:', iconsBaseHost ? iconsBaseHost.length : 'undefined');
  console.log('CategoriesReducer:', CategoriesReducer);
  
  return {
    data, dataParent, title, idCategorySelect, isLoading, secondLevelCategories, showCategories,
    iconsBaseHost, enableRegister,
    accessToken, postalCode
  };
};

const mapStateToPropsAction = {
  clearDataCategories,
  setDataCategories,
  setDataParentCategories,
  onClickBack,
  onClickOption,
  setCmsState,
  setUserLogout
};

export default connect(mapStateToProps, mapStateToPropsAction)(CategoriesContainer);
