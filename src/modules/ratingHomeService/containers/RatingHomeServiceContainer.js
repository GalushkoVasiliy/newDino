import React, { Component } from 'react';
import {FlatList, Keyboard, SafeAreaView, StyleSheet, View} from 'react-native';
import {Button} from 'react-native-elements';
import {connect} from 'react-redux';
import {IndicatorViewPager, PagerDotIndicator} from 'rn-viewpager';

// Actions
import {
  apiGetRatingPurchase,
  apiPostRatingPurchase,
  checkErrorFormRating,
  clearDataRating,
  getItemAllowScore,
  getItemAllowTextAnswer,
  getItemEmployeeId,
  getItemEmployeeName,
  getItemIcon,
  getItemImageEmployee,
  getItemQuestion,
  setStateRating
} from 'modules/rating/RatingActions';

// Components
import {Loading, NoData} from 'components';

// Containers
import RatingViewContainer from 'modules/rating/containers/RatingViewContainer';

// Resources
import {strings} from 'resources/locales/i18n';
import {Buttons, Style, Texts} from 'resources/styles';
import Color from 'resources/values/Color';
import {getItemEntityId} from '../../myAccount/giftCard/GiftCardActions';
import {apiGetDigitalTicketById} from '../../digitalTicket/DigitalTicketActions';
import RatingHomeServiceComponent from '../components/RatingHomeServiceComponent';
import {
  apiGetShippingRating, apiPostShippingRating, clearDataRatingHomeService,
  setStateRatingHomeService,
  setStateRatingHomeServiceArray
} from '../RatingHomeServiceActions';
import {getTicketIsTicket} from '../../digitalTicket/managers/DigitalTicketManager';
import {getOrderId} from '../../myAccount/orders/OrdersActions';
import RatingForm from '../../rating/components/RatingForm';
import Routing from "../../../Routing";
import {getRequiredQuestion} from "../../rating/managers/RatingManager";
import {analytics360} from "../../../services/analytics/AnalyticsActions";
import TagsAnalytics from "../../../services/analytics/TagsAnalytics";

class RatingHomeServiceContainer extends Component {

  componentDidMount() {
    this._clearData();
    this._apiGetRating();
  }

  componentWillUnmount() {
    Keyboard.dismiss();
    this._onBack()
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
        <View style={styles.container}>
          {this.renderQuestion()}
          {this.renderButton()}
        </View>
      </SafeAreaView>
    );
  }

  renderQuestion (){
    const {dataRating} = this.props;

    return(
      <FlatList
        data={dataRating}
        renderItem={({ item, index }) => this.renderForm(item, index)}
      />
    )
  }

  renderForm(question, index) {
    const { checkBoxRate, comments, dataRatingScores, error, isLoading, imagesBaseHost } = this.props;
    const allowComments = getItemAllowTextAnswer(question);
    const allowScore    = getItemAllowScore(question);
    const employeeId    = getItemEmployeeId(question);
    const employeeName  = getItemEmployeeName(question);
    const icon          = getItemIcon(question);
    const image         = getItemImageEmployee(question);
    const title         = getItemQuestion(question);
    const requiredQuestion = getRequiredQuestion(question);
    const checkBoxValue = checkBoxRate[index];
    const commentsValue = comments[index];


    return (
      <View style={styles.containerForm}>
        <RatingForm
          checkBoxRate={checkBoxValue}
          comments={commentsValue}
          icon={icon}
          image={image}
          imagesBaseHost={imagesBaseHost}
          dataOptions={dataRatingScores}
          employeeId={employeeId}
          employeeName={employeeName}
          title={title}
          error={error && error.length > index && error[index] ? [error[index]] : null}
          allowScore={allowScore}
          allowComments={allowComments}
          loading={isLoading}
          page={index}
          requiredQuestion={requiredQuestion}
          onValueChange={this._handleValueChange}
        />
      </View>
    )
  }

  renderButton() {
    const { isLoadingButton } = this.props;

    return (
      <View style={styles.containerButtons}>
        <Button
          title={!isLoadingButton ? strings('button.send') : ''}
          containerViewStyle={ [Buttons.containerButtonAllWidth, styles.containerButtonRight] }
          buttonStyle={ [Buttons.buttonPrimary, styles.button] }
          textStyle={ [Buttons.buttonText, Texts.textColorWhite] }
          color={Color.white}
          loading={isLoadingButton}
          onPress={!isLoadingButton ? this._apiPostShippingRating : null}
        />
      </View>
    )
  }


  /** PRIVATE METHODS **/
  _apiGetRating = () => {
    const { selectShop } = this.props;
    let id;
    const isTicket = getTicketIsTicket(selectShop)
    id = isTicket ? getItemEntityId(selectShop) : getOrderId(selectShop);
    this.props.apiGetShippingRating(id, isTicket);
  };

  _apiPostShippingRating = () => {
    const { selectShop } = this.props;
    const isTicket = getTicketIsTicket(selectShop)

    let id = isTicket ? getItemEntityId(selectShop) : getOrderId(selectShop);

    this.props.apiPostShippingRating(this.props, id, isTicket);
  };

  _onBack = () => {
    const { selectShop } = this.props;
    let id;
    const isTicket = getTicketIsTicket(selectShop)
    id = isTicket ? getItemEntityId(selectShop) : getOrderId(selectShop);

    this.props.analytics360({tag: TagsAnalytics.AnalyticsEventHomeDeliveryRefused, rating: id});
  }

  _clearData = () => {
    this.props.clearDataRatingHomeService();
  };

  _handleValueChange = (prop, value, page) => {
    // Update values into array fields
    if (prop === 'checkBoxRate' || prop === 'comments') {
      this.props.setStateRatingHomeServiceArray({ prop, value, page });
      return;
    }

    this.props.setStateRating({ prop, value });
  };

}


const styles = StyleSheet.create({
  container: {
    flex: 1
  },
  containerButtons: {
    padding: Style.PADDING,
  },
  containerForm:{
    margin: Style.PADDING
  }
});

const mapStateToProps = ({ AppReducer, DigitalTicketReducer, RatingHomeServiceReducer }) => {
  const { dataRatingScores, imagesBaseHost } = AppReducer;
  const { selectShop } = DigitalTicketReducer;
  const { checkBoxRate, comments, dataRating, isLoading, isLoadingButton, error } = RatingHomeServiceReducer;
  return {
    dataRatingScores, imagesBaseHost,
    selectShop,
    checkBoxRate, comments, dataRating, isLoading, isLoadingButton, error
  };
};

const mapStateToPropsAction = {
  apiGetShippingRating,
  apiPostShippingRating,
  clearDataRatingHomeService,
  setStateRatingHomeService,
  setStateRatingHomeServiceArray,
  analytics360
};

export default connect(mapStateToProps, mapStateToPropsAction)(RatingHomeServiceContainer);
