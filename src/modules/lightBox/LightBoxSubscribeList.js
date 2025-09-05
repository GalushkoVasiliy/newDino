import React, { Component } from 'react';
import {Animated, Keyboard, ScrollView, StyleSheet, Text, View} from 'react-native';
import {connect} from 'react-redux';
import {Button} from 'react-native-elements';

// Actions
import {
  apiPostWishListSubscribe,
  apiPostWishListUnsubscribe,
  getArrayDay,
  getWishListFromWishListId,
  getWishListId,
  getWishListName,
  getWishListSubscribed,
  getWishListSubsFrequency,
  getWishListSubsRefresh,
  setListState
} from 'modules/myAccount/lists/ListsActions';

// Components
import {FloatingCloseButton} from 'components';
import TextInputLayoutPickerItem from '../../components/TextInputLayoutPickerItem';
// Resources
import {strings} from 'resources/locales/i18n';
import {Buttons, Style, Texts} from 'resources/styles'
import Color from 'resources/values/Color';
import Routing from 'Routing';

const TRANSITION = 300;  // 0.3 seconds

class LightBoxShopsContainer extends Component<Props> {

  constructor(props) {
    super(props);
    this.state = {
      opacity: new Animated.Value(0)
    };
  }

  componentDidMount() {
    this._animationStart();
  }

  render() {
    return (
      <Animated.View style={[styles.container, { opacity: this.state.opacity }]}>
        <View style={styles.containerContent}>
          <View style={styles.containerScrollView}>
            {this.renderHeader()}
            {this.renderContent()}
          </View>
        </View>
      </Animated.View>
    );
  }

  renderContent() {
    const { dataList, listSelected } = this.props;
    const wishList   = getWishListFromWishListId(dataList, listSelected);
    const subscribed = getWishListSubscribed(wishList);
    if (!subscribed){
      return(this.renderContentSuccessSubscribe(wishList));
    }
    return(this.renderContentCancelSubscribe(wishList));
  }

  renderContentSuccessSubscribe(wishList) {
    const {error, isLoadingListSubscribe, optionDaySelected, optionSubscribeSelect, wishlistSubscribeFrequencies} = this.props;
    return (
      <View style={styles.containerInput}>

        <ScrollView contentContainerStyle={{flexGrow: 1, justifyContent : 'center'}}>
          <TextInputLayoutPickerItem
            data={wishlistSubscribeFrequencies}
            idSelect={optionSubscribeSelect}
            field={'optionSubscribeSelect'}
            selectedColor={Color.second}
            error={error}
            onChange={this._handleValueChange}
          />

          {this.renderViewMargin()}

          <TextInputLayoutPickerItem
            data={getArrayDay()}
            idSelect={optionDaySelected}
            field={'optionDaySelected'}
            selectedColor={Color.second}
            error={error}
            onChange={this._handleValueChange}
          />
        </ScrollView>

        <Button
          title={!isLoadingListSubscribe ? strings('button.continue') : ""}
          containerViewStyle={ [Buttons.containerButtonAllWidth, {/*marginTop: 15 */}] }
          buttonStyle={ Buttons.buttonPrimary }
          textStyle={ [Buttons.buttonText, Texts.textColorWhite] }
          onPress={!isLoadingListSubscribe ? () => this._onPressContinue(wishList) : null}
          loading={isLoadingListSubscribe}
        />
      </View>
    );
  }

  renderContentCancelSubscribe(wishList) {
    const {isLoadingListSubscribe} = this.props;
    const subsFrequency = getWishListSubsFrequency(wishList);
    const subsRefresh = getWishListSubsRefresh(wishList);

    return (
      <View style={styles.containerInput}>
        <View style={{ flex: 1, justifyContent: 'center' }}>

          {/*<Text style={Texts.textNormal}>{strings('lists.subscriptionType', {value: subsFrequency})}</Text>*/}
          <Text style={[Texts.subTitle, Texts.textColorSecond, {marginBottom: 0} ]}>{strings('lists.subscriptionType', {value: ''})}</Text>
          <Text style={Texts.textNormal}>{subsFrequency}</Text>

          {this.renderViewMargin()}

          <Text style={[Texts.subTitle, Texts.textColorSecond, {marginBottom: 0} ]}>{strings('lists.nextNotification', {value: ''})}</Text>
          <Text style={Texts.textNormal}>{subsRefresh}</Text>
        </View>
        <Button
          title={!isLoadingListSubscribe ? strings('button.cancel') : ''}
          containerViewStyle={ [Buttons.containerButtonAllWidth, {/*marginTop: 15 */}] }
          buttonStyle={ Buttons.buttonPrimary }
          textStyle={ [Buttons.buttonText, Texts.textColorWhite] }
          color={Color.white}
          onPress={!isLoadingListSubscribe ? () => this._onPressContinue(wishList) : null}
          loading={isLoadingListSubscribe}
        />
      </View>
    );
  }

  renderHeader() {
    const {dataList, listSelected } = this.props;
    const wishList   = getWishListFromWishListId(dataList, listSelected);
    const name       = getWishListName(wishList);
    const subscribed = getWishListSubscribed(wishList);
    return (
      <View style={styles.containerHeader}>
        <Text numberOfLines={3} style={ [Texts.title, Texts.textColorPrimary, Texts.alignLeft, {marginBottom: 0, width: '90%'}] }>
          { !subscribed ? strings('lists.subscribe',{name}) : strings('lists.cancelSubscription', {name})}
        </Text>
        <FloatingCloseButton
          containerStyle={styles.containerCloseButton}
          onPress={() => this._animationEnd()}
        />
      </View>
    )
  }

  renderViewMargin(){
    return (<View style={styles.containerMargin}/>)
  }

  /** PRIVATE METHODS **/
  _apiPostWishListSubscribe = (wishListId) => {
    this.props.apiPostWishListSubscribe(this.props, wishListId, () => this._animationEnd());
  };

  _apiPostWishListUnsubscribe = (wishListId) => {
    this.props.apiPostWishListUnsubscribe(this.props, wishListId, () => this._animationEnd());
  };

  _animationEnd = () => {
    Animated.timing(this.state.opacity, {
      duration: TRANSITION,
      toValue: 0,
    }).start((finished) => {
      finished && this._close()
    });
  };

  _animationStart = () => {
    Animated.timing(this.state.opacity, {
      duration: TRANSITION,
      toValue: 1,
    }).start();
  };

  _close = () => {
    Routing.pop();
  };

  _handleValueChange = (prop, value) => {
    this.props.setListState({ prop, value });
  };


  _onPressContinue = async(wishList) => {
    const wishListId = getWishListId(wishList);
    const subscribed = getWishListSubscribed(wishList);

    Keyboard.dismiss();
    if(!subscribed){
      this._apiPostWishListSubscribe(wishListId);
    }else{
      this._apiPostWishListUnsubscribe(wishListId);
    }
  };
}

const height = Style.DEVICE_HEIGHT / 1.8;
const width  = Style.DEVICE_WIDTH / 1.2;
const styles = StyleSheet.create({
  container: {
    // flex: 1,
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(00,00,00,0.8)',
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    justifyContent: 'center',
    alignItems: 'center'
  },
  containerCloseButton: {
    position: 'relative',
    padding: 5,
    paddingTop: 0,
    paddingBottom: 0,
    paddingLeft: 0,
    paddingRight: 0,
  },
  containerContent: {
    width: width,
    height: height,
    backgroundColor: Color.white,
    alignItems: 'center',
    borderRadius: 10
  },
  containerHeader: {
    width: '100%',
    justifyContent: 'center',
    paddingTop: 8,
    paddingBottom: 8,
    flexDirection: 'row',
  },
  containerMargin:{
    marginTop: Style.PADDING_LESS5,
    marginBottom: Style.PADDING_LESS5,
  },
  containerInput: {
    flex: 1,
    width: '100%',
  },
  containerScrollView: {
    flex: 1,
    width:'100%',
    paddingTop: Style.PADDING,
    paddingBottom: Style.PADDING,
    paddingLeft: Style.PADDING2,
    paddingRight: Style.PADDING2
  },
  input: {
  },
  textMessage: {
    marginTop: 10,
    marginBottom: 10
  }
});

const mapStateToProps = ({ AppReducer, ListsReducer, UserReducer }) => {
  const { wishlistSubscribeFrequencies } = AppReducer;
  const { dataList, error, listSelected, isLoadingListSubscribe, optionDaySelected, optionSubscribeSelect,  } = ListsReducer;
  const { accessToken } = UserReducer;

  return {
    wishlistSubscribeFrequencies,
    dataList, error, listSelected, isLoadingListSubscribe, optionDaySelected, optionSubscribeSelect,
    accessToken
  };
};

const mapStateToPropsAction = {
  apiPostWishListSubscribe,
  apiPostWishListUnsubscribe,
  setListState
};


export default connect(mapStateToProps, mapStateToPropsAction)(LightBoxShopsContainer);
