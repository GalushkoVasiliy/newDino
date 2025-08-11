import React, { Component } from 'react';
import {Keyboard, Platform, SafeAreaView, StyleSheet, Text, View} from 'react-native';
import {Button} from 'react-native-elements';
import {connect} from 'react-redux';

// Actions
import {getItemTicketId} from 'modules/digitalTicket/DigitalTicketActions';
import {
  apiGetRatingPurchase,
  apiPostRatingPurchase,
  checkErrorFormRating,
  clearDataRating,
  getItemAllowScore, getItemAllowTextAnswer,
  setStateRating
} from 'modules/rating/RatingActions';

// Components
import {Loading, NoData} from 'components';
import Screenshot from '../components/Screenshot';

// Containers
import RatingViewContainer from 'modules/rating/containers/RatingViewContainer';

// Resources
import {strings} from 'resources/locales/i18n';
import {Buttons, Style, Texts} from 'resources/styles';
import Color from 'resources/values/Color';
import {getItemEntityId} from '../../myAccount/giftCard/GiftCardActions';
import {apiGetDigitalTicketById} from '../../digitalTicket/DigitalTicketActions';
import Routing from '../../../Routing';
import {LightBoxRGPD} from '../../lightBox/LightBoxTypes';
import {getAllowScore, getRequiredQuestion} from '../managers/RatingManager';
import {PagerView} from "react-native-pager-view";
import TagsAnalytics from "../../../services/analytics/TagsAnalytics";
import {analytics360} from "../../../services/analytics/AnalyticsActions";
import {getTicketIsTicket} from "../../digitalTicket/managers/DigitalTicketManager";
import {getOrderId} from "../../myAccount/orders/OrdersActions";

class RatingContainer extends Component {

  state = {
    currentPage: 0
  };

  componentDidMount() {
    this._apiGetRating();
    this._handleValueChange('error', null);
  }

  componentWillUnmount() {
    Keyboard.dismiss();
    this._clearData();
    this._onBack();
  }

  render() {
    const { dataRating, isLoading, isLoadingButton } = this.props;

    if (isLoading && !isLoadingButton) {
      return <Loading transparent={true} visible={true} />
    }

    if (!dataRating || dataRating.length === 0) {
      return (
        <NoData textStyle={ [Texts.textNormal, Texts.alignCenter] }>
          {strings('rating.noData')}
        </NoData>
      )
    }

    return (
      <SafeAreaView style={styles.container}>
        {Platform.OS === 'ios' ? <Screenshot /> : <View />}
        <PagerView
          ref={viewPager => this.viewPager = viewPager}
          style={styles.containerViewPager}
          horizontalScroll={false} // Android Swipe disabled
          scrollEnabled={false} // iOs Swipe disabled
          //onPageSelected={(param) => this._setCurrentPage(param.position) }
          initialPage={0}
          //indicator={this._renderDotIndicator(dataRating.length)}
        >
          {
            dataRating.map((item, index) =>
              <View style={styles.containerPage} key={index.toString()}>
                <RatingViewContainer
                  question={item}
                  page={index}
                />
              </View>
            )
          }
        </PagerView>
        {this._renderDotIndicator()}
        {this.renderButton()}
      </SafeAreaView>
    );
  }

  renderButton() {
    const { dataRating, isLoadingButton } = this.props;
    const { currentPage } = this.state;
    const title = currentPage === dataRating.length - 1 ? strings('button.send') : strings('button.next');

    return (
      <View style={styles.containerButtons}>
        <Button
          title={strings('button.back')}
          containerViewStyle={ [Buttons.containerButtonAllWidth, styles.containerButtonLeft] }
          buttonStyle={ [Buttons.buttonPrimary, styles.button] }
          textStyle={ [Buttons.buttonText, Texts.textColorWhite] }
          disabled={currentPage === 0}
          onPress={this._onPressButtonBack}
        />
        <Button
          title={!isLoadingButton ? title : ''}
          containerViewStyle={ [Buttons.containerButtonAllWidth, styles.containerButtonRight] }
          buttonStyle={ [Buttons.buttonPrimary, styles.button] }
          textStyle={ [Buttons.buttonText, Texts.textColorWhite] }
          color={Color.white}
          loading={isLoadingButton}
          onPress={!isLoadingButton ? this._onPressButtonNext : null}
        />
      </View>
    )
  }

  _renderDotIndicator = () => {
    const {dataRating} = this.props;
    const {currentPage} = this.state;


    const ActiveDot = <View style={[styles.containerIndicator, styles.containerIndicatorSelected]} />,
        Dot = <View style={styles.containerIndicator} />;

    let dots = [];

    for (let key = 0; key < dataRating.length; key++) {
      dots.push(key === currentPage
          ? React.cloneElement(ActiveDot, { key })  // Active dot
          : React.cloneElement(Dot, { key })        // Other dots
      );
    }

    return (
        <View style={styles.pagination} pointerEvents="none">
          {dots}
        </View>
    );
  };


  /** PRIVATE METHODS **/
  _apiGetRating = () => {
    const { selectShop, idRating } = this.props;
    const entityId = getItemEntityId(selectShop);

    //this.props.analytics360({tag: TagsAnalytics.AnalyticsEventPurchaseRatingView, rating: idRating || entityId});
    this.props.apiGetRatingPurchase(this.props, idRating ? idRating: entityId);

    if(idRating) {
      this.props.apiGetDigitalTicketById(idRating);
    }
  };

  _apiPostRatingPurchase = () => {
    const { selectShop } = this.props;
    const entityId = getItemEntityId(selectShop);
    this.props.apiPostRatingPurchase(this.props, entityId);
  };

  _onBack = () => {
    const { selectShop, idRating } = this.props;
    const entityId = getItemEntityId(selectShop);

    this.props.analytics360({tag: TagsAnalytics.AnalyticsEventPurchaseRatingRefused, rating: idRating ? idRating: entityId});
  }

  _clearData = () => {
    this.props.clearDataRating();
  };

  _handleValueChange = (prop, value) => {
    this.props.setStateRating({ prop, value });
  };

  _onPressButtonBack = () => {
    const { currentPage } = this.state;

    // Back button disabled on the first question
    if (currentPage === 0) {
      return;
    }

    this._handleValueChange('error', null);
    this.viewPager.setPage(currentPage - 1);
    this._setCurrentPage(currentPage - 1);
  };

  _onPressButtonNext = async() => {
    const { checkBoxRate, comments, dataRating }  = this.props;
    const { currentPage } = this.state;
    const allowScore = getItemAllowScore(dataRating[currentPage]);
    const itemAllowTextAnswer = getItemAllowTextAnswer(dataRating[currentPage]);
    const requiredQuestion = getRequiredQuestion(dataRating[currentPage]);

    // Check form error
    if ((requiredQuestion && allowScore && !checkBoxRate[currentPage]) || (requiredQuestion && !allowScore && itemAllowTextAnswer && !comments[currentPage])) {
      const error = await this.props.checkErrorFormRating(this.props);
      if (error) return;
    }
    // Update currentPage of the viewPager
    if (currentPage < dataRating.length - 1) {
      this.viewPager.setPage(currentPage + 1);
      this._setCurrentPage(currentPage + 1);
      this._handleValueChange('error', null);
      return;
    }

    // Send values to server
    this._apiPostRatingPurchase();
  };

  _setCurrentPage = (position) => {
    this.setState({ currentPage: position })
  };
}

const dotSize = 12;
const styles = StyleSheet.create({
  button: {
    marginTop: 0
  },
  container: {
    flex: 1
  },
  containerButtonDisabled: {
    marginTop: 0
  },
  containerButtonLeft: {
    flex: 0.5,
    paddingRight: Style.PADDING_LESS5
  },
  containerButtonRight: {
    flex: 0.5,
    paddingLeft: Style.PADDING_LESS5
  },
  containerButtons: {
    flexDirection: 'row',
    padding: Style.PADDING
  },
  containerIndicator: {
    width: dotSize,
    height: dotSize,
    borderRadius: dotSize / 2,
    borderWidth: 1,
    borderColor: Color.second,
    backgroundColor: Color.white,
    marginLeft: Style.PADDING_LESS2,
    marginRight: Style.PADDING_LESS2,
    marginTop: Style.PADDING_LESS4,
  },
  containerIndicatorSelected: {
    width: dotSize,
    height: dotSize,
    borderRadius: dotSize / 2,
    backgroundColor: Color.second
  },
  containerPage: {
    flex: 1
  },
  containerViewPager: {
    flex: 1
  },
  pagination: {
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'flex-end',
    backgroundColor: 'transparent'
  },
});

const mapStateToProps = ({ DigitalTicketReducer, RatingReducer }) => {
  const { selectShop } = DigitalTicketReducer;
  const { checkBoxRate, comments, dataRating, isLoading, isLoadingButton } = RatingReducer;
  return {
    selectShop,
    checkBoxRate, comments, dataRating, isLoading, isLoadingButton
  };
};

let mapStateToPropsAction;
mapStateToPropsAction = {
  apiGetRatingPurchase,
  apiGetDigitalTicketById,
  apiPostRatingPurchase,
  checkErrorFormRating,
  clearDataRating,
  setStateRating,
  analytics360
};

export default connect(mapStateToProps, mapStateToPropsAction)(RatingContainer);
