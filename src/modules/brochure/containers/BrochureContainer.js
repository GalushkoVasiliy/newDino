import React, { Component } from 'react';
import {
  FlatList,
  Linking,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { connect } from 'react-redux';
import WebView from 'react-native-webview';

// Actions
import { setBrochureState, findBrochure, getPublitasBrochuresApi } from '../BrochureActions';

// Components
import {
  AsyncImage,
  FloatingCloseButton,
} from '../../../components';
import TextInputLayoutPickerItem from '../../../components/TextInputLayoutPickerItem';

// Managers
import BrochureManager from '../managers/BrochureManager';

// Resources
import { strings } from '../../../resources/locales/i18n';
import { Style, Texts } from '../../../resources/styles';
import { localAssets } from '../../../resources/assets/assets';
import Color from '../../../resources/values/Color';
import Routing from '../../../Routing';
import NavBarTitle from '../../navigation/NavBarTitle';
import { analytics360 } from '../../../services/analytics/AnalyticsActions';
import TagsAnalytics from '../../../services/analytics/TagsAnalytics';
import PublitasBrochureContainer from './PublitasBrochureContainer';
import NavBarMain from '../../navigation/NavBarMain';

class BrochureContainer extends Component {
  state = {
    key: 1,
  };

  componentWillUnmount() {
    this._resetBrochureContainer();
  }

  render() {
    return this.renderContent();
  }

  renderContent() {
    const { idSelect, tiendeo, isPublitasEnabled, currentPublitasBrochure } =
      this.props;
    const enabled = BrochureManager.getEnabled(tiendeo);
    
    console.log('=== BrochureContainer renderContent DEBUG ===');
    console.log('Props:', { idSelect, tiendeo, isPublitasEnabled, currentPublitasBrochure });
    console.log('tiendeo enabled:', enabled);
    console.log('tiendeo type:', typeof tiendeo);
    console.log('tiendeo value:', tiendeo);
    console.log('idSelect type:', typeof idSelect);
    console.log('idSelect value:', idSelect);
    console.log('Condition 1 (idSelect && enabled):', idSelect && enabled);
    console.log('Condition 2 (currentPublitasBrochure?.view):', currentPublitasBrochure?.view);
    console.log('Condition 3 (isPublitasEnabled):', isPublitasEnabled);

    if ((idSelect && enabled) || currentPublitasBrochure?.view) {
      console.log('Rendering WebView mode');
      return (
        <View style={styles.container}>
          <NavBarMain
            title={"Brochure"}
            blackFridayStore={this.props.blackFridayStore}
            sopladeraPostcode={this.props.sopladeraPostcode}
            accessToken={this.props.accessToken}
            postalCode={this.props.postalCode}
          />
          {this.renderNavBar()}
          {this.renderWebView()}
        </View>
      );
    }

    if (isPublitasEnabled) {
      console.log('Rendering Publitas mode');
      return (
        <View style={styles.container}>
          <NavBarMain
            title={"Brochure"}
            blackFridayStore={this.props.blackFridayStore}
            sopladeraPostcode={this.props.sopladeraPostcode}
            accessToken={this.props.accessToken}
            postalCode={this.props.postalCode}
          />
          <PublitasBrochureContainer />
        </View>
      );
    }

    console.log('Rendering default brochure list mode');
    return (
      <ScrollView style={styles.container}>
        <NavBarMain
          title={"Brochure"}
          blackFridayStore={this.props.blackFridayStore}
          sopladeraPostcode={this.props.sopladeraPostcode}
          accessToken={this.props.accessToken}
          postalCode={this.props.postalCode}
        />
        {this.renderTitle()}
        {/*this.renderTextDetail()*/}
        {this.renderPicker()}
        {this.renderList()}
      </ScrollView>
    );
  }

  renderNavBar() {
    //const { tiendeoSalesData, idSelect } = this.props;
    //const data = findBrochure(tiendeoSalesData, idSelect);
    const { currentPublitasBrochure } = this.props;
    return (
      <NavBarTitle
        title={currentPublitasBrochure?.title || strings('drawer.brochure')}
        //title={data && data.label ? data.label :strings('drawer.brochure')}
        onPress={() => this._resetBrochureContainer()}
      />
    );
  }

  renderTitle() {
    return (
      <View style={[styles.containerDetails, { paddingBottom: 0 }]}>
        <Text style={[Texts.title, { color: Color.second }]}>
          {strings('brochure.offerInStores')}
        </Text>
      </View>
    );
  }

  renderTextDetail() {
    return (
      <View style={styles.containerDetails}>
        <Text style={[Texts.textNormal]}>{strings('brochure.textDetail')}</Text>
      </View>
    );
  }

  renderPicker() {
    const { salesData, idSelect, tiendeo, tiendeoSalesData } = this.props;
    const enabled = BrochureManager.getEnabled(tiendeo);
    
    console.log('=== BrochureContainer renderPicker DEBUG ===');
    console.log('salesData:', salesData);
    console.log('tiendeoSalesData:', tiendeoSalesData);
    console.log('idSelect:', idSelect);
    console.log('tiendeo:', tiendeo);
    console.log('enabled:', enabled);
    console.log('Picker data source:', enabled ? tiendeoSalesData : salesData);
    console.log('Data source type:', typeof (enabled ? tiendeoSalesData : salesData));
    console.log('Data source length:', (enabled ? tiendeoSalesData : salesData) ? (enabled ? tiendeoSalesData : salesData).length : 'undefined');
    console.log('BrochureManager.getEnabled result:', enabled);
    console.log('BrochureManager.getEnabled type:', typeof enabled);

    return (
      <View style={[styles.containerDetails, { paddingTop: 0 }]}>
        <TextInputLayoutPickerItem
          data={enabled ? tiendeoSalesData : salesData}
          idSelect={idSelect}
          field={'idSelect'}
          onChange={this._handleValueChange}
        />
      </View>
    );
  }

  renderList() {
    const { salesData, idSelect, tiendeo } = this.props;
    
    console.log('=== BrochureContainer renderList DEBUG ===');
    console.log('salesData:', salesData);
    console.log('idSelect:', idSelect);
    console.log('tiendeo:', tiendeo);
    console.log('salesData type:', typeof salesData);
    console.log('salesData length:', salesData ? salesData.length : 'undefined');

    if (!idSelect) {
      console.log('No idSelect, returning empty view');
      return <View />;
    }

    const data = findBrochure(salesData, idSelect);
    console.log('Found brochure data:', data);
    console.log('Data type:', typeof data);
    console.log('Data keys:', data ? Object.keys(data) : 'null');

    if (data) {
      const label = BrochureManager.getLabel(data);
      const key = BrochureManager.getKey(data);
      const offers = BrochureManager.getOffers(data);
      
      console.log('Brochure details:', { label, key, offers });
      console.log('Offers type:', typeof offers);
      console.log('Offers length:', offers ? offers.length : 'undefined');
      
      return (
        <View>
          <View style={{ padding: Style.PADDING }}>
            <Text
              style={[
                Texts.textNormal,
                { color: Color.primary, fontWeight: '800' },
              ]}>
              {strings('brochure.infoSelectCatalog', { island: label })}
            </Text>
          </View>
          <FlatList
            contentContainerStyle={{ flex: 1 }}
            data={offers}
            keyExtractor={(item, key) => key.toString()}
            renderItem={({ item }) => this.renderItem(item, key)}
          />
        </View>
      );
    } else {
      console.log('No brochure data found for idSelect:', idSelect);
    }
  }

  renderItem(item, key) {
    const { salesPath, imagesBaseHost } = this.props;

    const title = BrochureManager.parseToJson(BrochureManager.getTitle(item));
    const image = BrochureManager.getImage(item);
    const pdf = BrochureManager.getPDF(item);

    return (
      <TouchableOpacity
        style={styles.containerItem}
        onPress={() =>
          this._downloadPDF(
            title,
            `${imagesBaseHost}${salesPath}/${key}/${pdf}`,
          )
        }>
        <Text style={[Texts.title, Texts.alignCenter, Texts.textColorSecond]}>
          {title}
        </Text>
        <AsyncImage
          source={{ uri: `${imagesBaseHost}${salesPath}/${key}/${image}` }}
          style={styles.image}
          resizeMode={'contain'}
          placeholderColor={Color.white}
          placeholderImage={localAssets.imgPlaceholder}
        />
        {/*<Button
          title={ strings('brochure.downloadCatalog') }
          textStyle={[Buttons.buttonText, Texts.textColorPrimary]}
          buttonStyle={[
            Buttons.buttonWhitePrimaryBorder,
          ]}
          onPress={() => this._downloadPDF(title, `${imagesBaseHost}${salesPath}/${key}/${pdf}`)}
          containerViewStyle={[Buttons.containerButtonAllWidth, {marginBottom: Style.PADDING} ]}
        />*/}
      </TouchableOpacity>
    );
  }

  renderWebView() {
    const {
      idSelect,
      tiendeoSalesData,
      isPublitasEnabled,
      currentPublitasBrochure,
    } = this.props;
    const data = findBrochure(tiendeoSalesData, idSelect);
    let html =
      "<head><meta name='viewport' content='width=device-width, initial-scale=1, user-scalable=no'></head><body><div id='tiendeo_container'></div><script src='https://www.tiendeo.com/_integrations/slider.js?integration=hiperdino&amp;city=AAAA'></script></body>";
    html = html.replace('AAAA', data.offers);

    return (
      <WebView
        source={{
          ...(isPublitasEnabled && currentPublitasBrochure?.view
            ? { uri: currentPublitasBrochure?.view }
            : { html }),
          baseUrl: '',
        }}
        style={{ height: 500, width: '100%' }}
        originWhitelist={['*']}
        startInLoadingState={true}
        onNavigationStateChange={this._onNavigationStateChange.bind(this)}
        key={this.state.key}
      />
    );
  }

  _onNavigationStateChange(webViewState) {
    const { url } = webViewState;

    if (
      url ===
      'https://www.tiendeo.com/' /*|| ((!url.includes("hiperdino")) && !url.includes(".pdf") && url !== "about:blank")*/
    ) {
      this.setState({
        key: this.state.key + 1,
      });
    }
  }

  /** PRIVATE METHODS **/
  _handleValueChange = (prop, value) => {
    this.props.setBrochureState({ prop, value });

    if (value !== 0) {
      const { tiendeoSalesData } = this.props;

      const result = tiendeoSalesData.filter(
        element => element.value === value,
      );

      this.props.analytics360({
        tag: TagsAnalytics.AnalyticsEventBrochureAccess,
        nameIslandParams: result[0]?.label || value,
      });
    }
  };

  onPressDetails(title, url) {
    Routing.route(Routing.brochureDetails, { title: title, url: url });
  }

  _downloadPDF(title, url) {
    Linking.openURL(url).catch(error =>
      console.error('An error occurred', error),
    );
  }
  _resetBrochureContainer() {
    const { isPublitasEnabled } = this.props;
    const payload = {
      prop: isPublitasEnabled ? 'currentPublitasBrochure' : 'idSelect',
      value: isPublitasEnabled ? { view: '', title: '' } : 0,
    };
    this._handleValueChange(payload.prop, payload.value);
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Color.white,
  },
  containerClose: {
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
    left: 0,
    paddingTop: 13,
    right: Style.DEVICE_WIDTH - 100,
  },
  containerDetails: {
    padding: Style.PADDING,
  },
  containerItem: {
    flex: 1,
    padding: Style.PADDING,
    alignItems: 'center',
  },
  image: {
    marginTop: Style.PADDING_LESS2,
    height: 400,
    width: 400,
    ...Platform.select({
      ios: {
        shadowColor: '#a5a5a5',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.8,
        shadowRadius: 3,
      },
      android: {
        // elevation: 5,
      },
    }),
  },
});

const mapStateToProps = ({ AppReducer, BrochureReducer }) => {
  console.log('=== BrochureContainer mapStateToProps DEBUG ===');
  console.log('AppReducer:', AppReducer);
  console.log('BrochureReducer:', BrochureReducer);
  
  const {
    salesData,
    salesPath,
    imagesBaseHost,
    tiendeo,
    tiendeoSalesData,
    publitasConfig,
  } = AppReducer;
  
  const { idSelect, currentPublitasBrochure } = BrochureReducer;
  
  console.log('Extracted values:', {
    salesData,
    salesPath,
    imagesBaseHost,
    tiendeo,
    tiendeoSalesData,
    publitasConfig,
    idSelect,
    currentPublitasBrochure,
  });
  
  console.log('publitasConfig details:', {
    type: typeof publitasConfig,
    value: publitasConfig,
    enabled: publitasConfig?.enabled,
  });
  
  return {
    salesData,
    salesPath,
    idSelect,
    imagesBaseHost,
    tiendeo,
    tiendeoSalesData,
    isPublitasEnabled: publitasConfig?.enabled,
    currentPublitasBrochure,
  };
};

const mapStateToPropsAction = {
  setBrochureState,
  getPublitasBrochuresApi,
  analytics360,
};

export default connect(
  mapStateToProps,
  mapStateToPropsAction,
)(BrochureContainer);
