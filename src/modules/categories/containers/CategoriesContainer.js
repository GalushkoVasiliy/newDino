import React, { useState, useEffect } from 'react';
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
import NavBarMain from '../../navigation/NavBarMain';

const CategoriesContainer = (props) => {
  const [assets, setAssets] = useState(getAsset());


  const getAssets = async () => {
    try {
      const assets = await getAsset();
      setAssets(assets);
      console.log('Categories assets loaded successfully:', Object.keys(assets));
    } catch (error) {
      console.error('Error loading categories assets:', error);
    }
  }

  useEffect(() => {
    getAssets()
  }, [])

  const onClickOption = (item, index, isChildren) =>{
    props.onClickOption(item, index, isChildren);
  };

  const renderEmptyList = () => {
    return (
      <NoData
        textStyle={ [Texts.textNormal, Texts.alignCenter] }
      >
        {strings('home.emptyList')}
      </NoData>
    );
  };

  const renderCategories = () => {
    const { data, isLoading, showCategories, iconsBaseHost, idCategorySelect } = props;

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
              onPress={ (item, indexDad, isChildren) => onClickOption(item, indexDad, isChildren) }
              defaultImage={localAssets.icDefaultCategory}
              arrowDown={assets['arrow-down']}
              arrowRight={assets['arrow-right']}
              idCategorySelect={idCategorySelect}
            /> }
          ListEmptyComponent={!isLoading && renderEmptyList}
        />
      </View>
    )
  }

  const checkAuthAndPostalCode = () => {
    const { accessToken, postalCode, navigation } = props;
    
    console.log('=== checkAuthAndPostalCode ===');
    console.log('accessToken:', accessToken);
    console.log('postalCode:', postalCode);
    
    if (!accessToken && !postalCode) {
      console.log('User not authorized or no postal code, redirecting to PostalCode');
      navigation.navigate('postalCode');
    }
  };

  useEffect(() => {
    checkAuthAndPostalCode();
  }, [props.accessToken, props.postalCode]);

  return(
    <View style={styles.containerContent}>
      <NavBarMain
        title={"Online shopping"}
        blackFridayStore={props.blackFridayStore}
        sopladeraPostcode={props.sopladeraPostcode}
        accessToken={props.accessToken}
        postalCode={props.postalCode}
      />

      <HeaderDrawer/>

      {props.isLoading ?
        <Loading transparent={true} visible={props.isLoading}/>
        :
        <ScrollView contentContainerStyle={{paddingBottom: Style.PADDING}}>
        {renderCategories()}

      </ScrollView>
      }
    </View>
  );

}

// class CategoriesContainer extends Component {

//   state = {
//     assets: getAsset(),
//   };

//   async componentDidMount() {
//     try {
//       const assets = await getAsset();
//       this.setState({ assets });
//       console.log('Categories assets loaded successfully:', Object.keys(assets));
      
//       // Проверяем авторизацию и почтовый код
//       this.checkAuthAndPostalCode();
      
//       // Добавляем слушатель фокуса
//       // this.focusListener = this.props.navigation.addListener('focus', this.componentDidFocus);
//     } catch (error) {
//       console.error('Error loading categories assets:', error);
//     }
//   }

//   componentWillUnmount() {
//     // Убираем слушатель фокуса
//     if (this.focusListener) {
//       this.focusListener();
//     }
//   }

//   checkAuthAndPostalCode = () => {
//     const { accessToken, postalCode, navigation } = this.props;
    
//     console.log('=== checkAuthAndPostalCode ===');
//     console.log('accessToken:', accessToken);
//     console.log('postalCode:', postalCode);
    
//     // Если пользователь не авторизован или не ввел почтовый код
//     if (!accessToken || !postalCode) {
//       console.log('User not authorized or no postal code, redirecting to PostalCode');
//       // Перенаправляем на экран ввода почтового кода
//       navigation.navigate('postalCode');
//     }
//   };

//   componentDidUpdate(prevProps) {
//     // Проверяем изменения в авторизации или почтовом коде
//     if (prevProps.accessToken !== this.props.accessToken || 
//         prevProps.postalCode !== this.props.postalCode) {
//       this.checkAuthAndPostalCode();
//     }
//   }

//   componentDidFocus = () => {
//     // Проверяем при каждом фокусе на таб
//     console.log('=== CategoriesContainer focused ===');
//     this.checkAuthAndPostalCode();
//   };

//   render() {
//     const { isLoading } = this.props;

//     return(
//       <View style={styles.containerContent}>
//         <NavBarMain
//           title={"Online shopping"}
//           blackFridayStore={this.props.blackFridayStore}
//           sopladeraPostcode={this.props.sopladeraPostcode}
//           accessToken={this.props.accessToken}
//           postalCode={this.props.postalCode}
//         />

//         <HeaderDrawer/>

//         {isLoading ?
//           <Loading transparent={true} visible={isLoading}/>
//           :
//           <ScrollView contentContainerStyle={{paddingBottom: Style.PADDING}}>
//           {this.renderCategories()}

//         </ScrollView>
//         }
//       </View>
//     );
//   }

//   renderCategories () {
//     const { data, isLoading, showCategories, iconsBaseHost, idCategorySelect } = this.props;
//     const { assets } = this.state;

//     return(
//       <View pointerEvents={isLoading ? 'none' : 'auto'}>
//         <FlatList
//           contentContainerStyle={[ styles.containerFlatList, data && data.length ? null : { justifyContent: 'center'} ]}
//           extraData={idCategorySelect}
//           data={data}
//           keyExtractor={item => item.category_id}
//           renderItem={({ item, index }) =>
//             <ItemCategories
//               item={item}
//               indexDad={index}
//               showChildren={showCategories ? showCategories[index] : false}
//               iconsBaseHost={iconsBaseHost}
//               onPress={ (item, indexDad, isChildren) => this._onClickOption(item, indexDad, isChildren) }
//               defaultImage={localAssets.icDefaultCategory}
//               arrowDown={assets['arrow-down']}
//               arrowRight={assets['arrow-right']}
//               idCategorySelect={idCategorySelect}
//             /> }
//           ListEmptyComponent={!isLoading && this._renderEmptyList}
//         />
//       </View>
//     )
//   }

//   /** PRIVATE METHODS **/

//   _onClickOption = (item, index, isChildren) =>{
//     this.props.onClickOption(item, index, isChildren);
//   };

//   _renderEmptyList = () => {
//     return (
//       <NoData
//         textStyle={ [Texts.textNormal, Texts.alignCenter] }
//       >
//         {strings('home.emptyList')}
//       </NoData>
//     );
//   };
// }

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginBottom: 0,
    marginTop: 0,
  },
  containerContent: {
    flex: 1,
    backgroundColor: Color.white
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
