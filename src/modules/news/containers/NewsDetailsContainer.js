import React, {Component, } from 'react';
import {
  Dimensions,
  Platform,
  StyleSheet,
  View,
} from 'react-native';
import { WebView } from 'react-native-webview';
import { connect } from 'react-redux';
import {Button} from 'react-native-elements';
import Share from 'react-native-share';

// Actions
import {
  apiGetNewsDetails,
  clearDataNewsDetail,
  getNewsContentHtml,
  getNewsTitle
} from 'modules/news/NewsActions';

// Components
import {Breadcrumb, Loading, Step} from 'components';

// Resources
import {strings} from 'resources/locales/i18n';
import {Buttons, Style, Texts} from 'resources/styles';
import Color from 'resources/values/Color';
import Routing from 'Routing';
import {getNewsUrl, getSharingNews} from '../NewsActions';

let webView;
class NewsDetailsContainer extends Component {

  state = {
    isLoading: false,
  };

  componentDidMount () {
    //this._clearDataNewsDetail();
    this._apiGetNewsDetails();
  }

  render() {
    const { dataNewsDetails } = this.props;
    const title = getNewsTitle(dataNewsDetails);
    let html  = getNewsContentHtml(dataNewsDetails);


    return (
      <View style={ styles.container } pointerEvents={this.state.isLoading ? 'none' : 'auto'}>
        <Breadcrumb
          step={Step.LAST}
          newsDetailName={title}
          onPressHome={() => this._onPressBreadCrumb(Routing.home)}
          onPressTitleMiddle={() => this._onPressBreadCrumb(Routing.news)}
          titleMiddle={strings('title.news')}
        />
        <WebView
          key={this.state.key}
          ref={webViewRef =>  webView = webViewRef}
          style={styles.webView}
          source={{html: html, baseUrl: ''}}
          scalesPageToFit={false}
          useWebKit={false}
          automaticallyAdjustContentInsets={true}
          originWhitelist={["file://"]}
        />
        <View style={{ margin: Style.PADDING }}>
          <Button
            title={strings('button.share')}
            containerViewStyle={[ Buttons.containerButtonAllWidth ]}
            textStyle={[ styles.buttonText, Texts.textColorWhite ]}
            buttonStyle={[
              Buttons.buttonPrimary,
            ]}
            onPress={() => this._onPressShare()}
        />
        </View>
      </View>
    )
  }

  /** PRIVATE METHODS **/
  _apiGetNewsDetails = () => {
    this.props.apiGetNewsDetails(this.props);
  };

  _clearDataNewsDetail = () => {
    this.props.clearDataNewsDetail();
  };

  _onPressBreadCrumb = (tag) => {
    switch (tag) {
      case Routing.home:
        return Routing.route(Routing.home, {type: 'replace'});

      case Routing.news:
        return Routing.pop();
    }
  };

  _onPressShare = () => {
    const { sharing, dataNewsDetails } = this.props
    const url =     getNewsUrl(dataNewsDetails);
    const title =   getNewsTitle(dataNewsDetails);
    const message = getSharingNews(sharing)


    const options = Platform.select({
      default: {
        title,
        subject: title,
        message: `${message} ${url}`,
      },
    });

    Share.open(options);
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  textTitle: {
    color: Color.primary,
    paddingLeft: Style.PADDING_LESS8,
    paddingRight: Style.PADDING_LESS8,
  },
  webView: {
    flex: 1,
  }
});

const mapStateToProps = ({ UserReducer, NewsReducer, AppReducer }) => {
  const { dataNewsDetails, idSelectNews } = NewsReducer;
  const { storeCode } = UserReducer;
  const { sharing } = AppReducer;
  return {
    dataNewsDetails, idSelectNews,
    storeCode, sharing
  };
};

const mapStateToPropsAction = {
  apiGetNewsDetails,
  clearDataNewsDetail
};

export default connect(mapStateToProps, mapStateToPropsAction)(NewsDetailsContainer);
