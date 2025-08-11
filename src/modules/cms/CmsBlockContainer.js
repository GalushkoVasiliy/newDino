import React, {Component} from 'react';
import {Platform, StyleSheet, View, Text, TouchableOpacity, Image} from 'react-native';
import {WebView} from 'react-native-webview';
import {connect} from 'react-redux';

// Actions
import { getNewsContentHtml } from 'modules/news/NewsActions';
import {apiGetCmsBlock, setCmsState} from 'modules/cms/CmsActions';

// Resources
import {strings} from 'resources/locales/i18n';
import {Style} from 'resources/styles';
import Color from 'resources/values/Color';
import {FloatingCloseButton} from '../../components';


class CmsBlockContainer extends Component {

  componentDidMount() {
    this._cleardataCmsBlock();
    this._apiGetCmsBlock();
  }

  componentDidUpdate(prevProps) {
    if (prevProps.cmsBlockSelect !== this.props.cmsBlockSelect){
      this._cleardataCmsBlock();
      this._apiGetCmsBlock();
    }
  }

  render() {
    const { dataCmsBlock, isLoadingCmsBlock, showBlockCms } = this.props;
    const html  = getNewsContentHtml(dataCmsBlock);


    if (showBlockCms){
      return (
        <View style={ styles.container } pointerEvents={isLoadingCmsBlock ? 'none' : 'auto'}>
          <FloatingCloseButton
            containerStyle={styles.containerCloseButton}
            onPress={() => this._setCmsState('showBlockCms', false)}
          />
          {
            isLoadingCmsBlock === false && !dataCmsBlock ?
              <View style={styles.containerEmptyList}>
                <Text style={styles.textCenter}>{strings('cms.emptyList')}</Text>
              </View>
              :
              <WebView
                style={styles.webView}
                source={{html: html, baseUrl: ''}}
                startInLoadingState={false}
                scalesPageToFit={ false }
                useWebKit={false}
                automaticallyAdjustContentInsets={true}
                originWhitelist={["file://"]}
              />
          }
        </View>
      )
    }

    return (<View/>)


  }

  /** PRIVATE METHODS **/
  _apiGetCmsBlock = () => {
    const { storeCode, cmsBlockSelect } = this.props;
    const props = { storeCode, cmsBlockSelect };
    this.props.apiGetCmsBlock(props);
  };

  _cleardataCmsBlock = () => {
    this._setCmsState('dataCmsBlock', '')
  };

  _setCmsState = (props, value) => {
    this.props.setCmsState({ prop: props, value: value});
  };
}

const height = Style.DEVICE_HEIGHT / 2.5;
const width  = Style.DEVICE_WIDTH - (Style.PADDING * 2);

const styles = StyleSheet.create({
  container: {
    width: width,
    height: height,
    justifyContent: 'flex-start',
    position: 'absolute',
    left: Style.PADDING,
    right: Style.PADDING,
    padding: Style.PADDING_LESS5,
    bottom: (Style.DEVICE_HEIGHT / 2 ) - (height / 2),
    borderRadius: 10,
    borderColor: Color.grayLine,
    borderWidth: 2,
    backgroundColor:'white'
  },
  containerEmptyList:{
    flex:1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  containerCloseButton: {
    position: 'relative',
    alignSelf: 'flex-end',
    padding: 10
  },
  textTitle: {
    color: Color.primary,
    paddingLeft: Style.PADDING_LESS8,
    paddingRight: Style.PADDING_LESS8,
  },
  textCenter: {
    textAlign: 'center'
  },
  webView: {
    flex: 1,
  }
});

const mapStateToProps = ({ CmsReducer, UserReducer }) => {
  const { dataCmsBlock, cmsBlockSelect, isLoadingCmsBlock, showBlockCms } = CmsReducer;
  const { storeCode } = UserReducer;
  return { dataCmsBlock, cmsBlockSelect, isLoadingCmsBlock, storeCode, showBlockCms };
};

const mapStateToPropsAction = {
  apiGetCmsBlock,
  setCmsState
};

export default connect(mapStateToProps, mapStateToPropsAction)(CmsBlockContainer);
