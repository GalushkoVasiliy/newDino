import React, { Component } from 'react';
import {SafeAreaView, StyleSheet, View, FlatList, Text} from 'react-native';
import {connect} from 'react-redux';

// Actions
import {
  apiGetRatingResult,
  clearDataRating,
  getItemComment,
  getItemQuestionText,
  getItemRate,
} from '../RatingActions';

// Components

// Containers

// Resources
import {getTicketEntityId, getTicketId} from '../../digitalTicket/managers/DigitalTicketManager';
import {Style, Texts} from '../../../resources/styles';
import RatingResultContainer from './RatingResultContainer';
import RatingResultComponent from '../components/RatingResultComponent';
import Routing from '../../../Routing';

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
    const { selectShop } = this.props
    let ticketId = getTicketEntityId(selectShop)

    this.props.apiGetRatingResult(this.props, ticketId);
  };

  _clearData = () => {
    this.props.clearDataRating();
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

const mapStateToProps = ({ AppReducer, DigitalTicketReducer, UserReducer, RatingReducer }) => {
  const { dataRatingScores } = AppReducer;
  const { selectShop } = DigitalTicketReducer;
  const { dataRatingResult, isLoading } = RatingReducer;
  const { postalCode, accessToken } = UserReducer;
  return {
    dataRatingScores,
    selectShop,
    dataRatingResult, isLoading,
    postalCode, accessToken
  };
};

let mapStateToPropsAction = {
  apiGetRatingResult,
  clearDataRating
};



export default connect(mapStateToProps, mapStateToPropsAction)(RatingShowResultContainer);
