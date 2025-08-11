import React, { Component } from 'react';
import { StyleSheet, View, Text, Platform } from 'react-native';
import { WebView } from 'react-native-webview';
import { connect } from 'react-redux';

// Actions
import { getNewsContentHtml } from 'modules/news/NewsActions';
import { apiGetCms, apiGetCmsBlock, setCmsState } from 'modules/cms/CmsActions';

// Resources
import { strings } from 'resources/locales/i18n';
import { Style } from 'resources/styles';
import Color from 'resources/values/Color';
import { Loading } from '../../components';
import { incrementTextOnIOSStringify } from './utils';

class CmsContainer extends Component {
  componentDidMount() {
    this._clearDataCms();
    this._apiGetCms();
  }

  componentDidUpdate(prevProps) {
    if (prevProps.cmsSelect !== this.props.cmsSelect) {
      this._clearDataCms();
      this._apiGetCms();
    }
  }

  render() {
    const {
      dataCms,
      isLoadingCms,
      customImgSize,
      hasCustomImgSize = true,
      dataCmsBlock,
      isCmsBlock,
      isLoadingCmsBlock,
      customInjectedJavaScript = '',
    } = this.props;

    const dataToRender = isCmsBlock ? dataCmsBlock : dataCms;
    const html = getNewsContentHtml(
      dataToRender,
      customImgSize,
      hasCustomImgSize,
    );

    if (isLoadingCmsBlock || isLoadingCms) {
      return <Loading />;
    }

    const iOSBiggerText =
      Platform.OS === 'ios' ? incrementTextOnIOSStringify : '';
    const propsAndIOSJs = customInjectedJavaScript + iOSBiggerText;
    return (
      <View
        style={styles.container}
        pointerEvents={isLoadingCms ? 'none' : 'auto'}>
        {dataToRender ? (
          <WebView
            ref={ref => (this.webView = ref)}
            style={styles.webView}
            source={{ html, baseUrl: '' }}
            startInLoadingState={false}
            scalesPageToFit={false}
            useWebKit={false}
            automaticallyAdjustContentInsets={true}
            originWhitelist={['file://']}
            injectedJavaScript={propsAndIOSJs}
            onMessage={() => {}}
          />
        ) : (
          <View style={styles.containerEmptyList}>
            <Text style={styles.textCenter}>{strings('cms.emptyList')}</Text>
          </View>
        )}
      </View>
    );
  }

  /** PRIVATE METHODS **/
  _apiGetCms = () => {
    const { storeCode, cmsSelect, cmsBlockSelect, isCmsBlock } = this.props;
    const props = {
      storeCode,
      ...(isCmsBlock ? { cmsBlockSelect } : { cmsSelect }),
    };
    if (isCmsBlock) {
      this.props.apiGetCmsBlock(props);
      return;
    }
    this.props.apiGetCms(props);
  };

  _clearDataCms = () => {
    const { isCmsBlock } = this.props;
    this._setCmsState(isCmsBlock ? 'dataCmsBlock' : 'dataCms', '');
  };

  _setCmsState = (props, value) => {
    this.props.setCmsState({ prop: props, value: value });
  };
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  containerEmptyList: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  textTitle: {
    color: Color.primary,
    paddingLeft: Style.PADDING_LESS8,
    paddingRight: Style.PADDING_LESS8,
  },
  textCenter: {
    textAlign: 'center',
  },
  webView: {
    flex: 1,
  },
});

const mapStateToProps = ({ CmsReducer, UserReducer }) => {
  const {
    dataCms,
    dataCmsBlock,
    cmsBlockSelect,
    cmsSelect,
    isLoadingCms,
    isLoadingCmsBlock,
  } = CmsReducer;
  const { storeCode } = UserReducer;
  return {
    dataCms,
    cmsSelect,
    isLoadingCms,
    storeCode,
    dataCmsBlock,
    cmsBlockSelect,
    isLoadingCmsBlock,
  };
};

const mapStateToPropsAction = {
  apiGetCms,
  setCmsState,
  apiGetCmsBlock,
};

export default connect(mapStateToProps, mapStateToPropsAction)(CmsContainer);
