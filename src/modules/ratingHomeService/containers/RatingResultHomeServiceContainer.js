import React, { Component } from 'react';
import {SafeAreaView, StyleSheet, View, FlatList, Text} from 'react-native';
import {connect} from 'react-redux';

// Actions
import {
  getItemComment,
  getItemQuestionText,
  getItemRate,
} from '../../rating/RatingActions';

// Components

// Containers

// Resources
import {getTicketEntityId, getTicketId, getTicketIsTicket} from '../../digitalTicket/managers/DigitalTicketManager';
import RatingResultComponent from '../../rating/components/RatingResultComponent';

import {
  apiGetShippingRating, apiGetShippingRatingResult,
  apiPostShippingRating,
  clearDataRatingHomeService,
  setStateRatingHomeService, setStateRatingHomeServiceArray
} from '../RatingHomeServiceActions';
import {getItemEntityId} from '../../myAccount/giftCard/GiftCardActions';
import {getOrderId} from '../../myAccount/orders/OrdersActions';

class RatingShowResultContainer extends Component {

  componentDidMount() {
    this._clearData();
    this._apiGetRatingResults();
  }

  render() {
    const {isLoading, dataRatingResult} = this.props
    return (
      <SafeAreaView style={styles.container}>
        <View style={{ flex:1 }}>
          <FlatList
            style={{flex: 1}}
            data={dataRatingResult}
            keyExtractor={ (item, key) => key.toString()}
            renderItem={ ({ item }) => this._renderItem(item) }
            refreshing={isLoading}
            onRefresh={this._onFlatListRefresh}
          />
        </View>
      </SafeAreaView>
    );
  }

  /** PRIVATE METHODS **/
  _apiGetRatingResults = () => {
    const { selectShop } = this.props;
    let id;
    const isTicket = getTicketIsTicket(selectShop)
    id = isTicket ? getItemEntityId(selectShop) : getOrderId(selectShop);

    this.props.apiGetShippingRatingResult(id, isTicket);
  };

  _clearData = () => {
    this.props.clearDataRatingHomeService();
  };

  _handleValueChange = (prop, value) => {
    this.props.setStateRating({ prop, value });
  };

  _onFlatListRefresh = async() => {
    this._apiGetRatingResults()
  };

  _renderItem = (item) => {
    const {dataRatingScores} = this.props;
    let comment  = getItemComment(item)
    let question = getItemQuestionText(item)
    let rate     = getItemRate(item)

    if(comment === "" && rate === "0"){
      return
    }

    return(
      <RatingResultComponent
        comment={comment}
        dataOptions={dataRatingScores}
        question={question}
        rate={rate}
      />
    )
  };
}

const styles = StyleSheet.create({
  container: {
    flex: 1
  }
});

const mapStateToProps = ({ AppReducer, DigitalTicketReducer, RatingHomeServiceReducer }) => {
  const { dataRatingScores, imagesBaseHost } = AppReducer;
  const { selectShop } = DigitalTicketReducer;
  const { dataRatingResult, isLoading } = RatingHomeServiceReducer;
  return {
    dataRatingScores, imagesBaseHost,
    selectShop,
    dataRatingResult, isLoading
  };
};

const mapStateToPropsAction = {
  apiGetShippingRatingResult,
  clearDataRatingHomeService,
  setStateRatingHomeService,
  setStateRatingHomeServiceArray
};



export default connect(mapStateToProps, mapStateToPropsAction)(RatingShowResultContainer);
