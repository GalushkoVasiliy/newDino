import React, {Component} from 'react';
import {FlatList, StyleSheet, View} from 'react-native';
import {connect} from 'react-redux';

// Actions
import {
  apiGetGiftCardMovements,
  getItemCardMovementAmount,
  getItemCardMovementName,
  getItemCardMovementOrderId,
  getItemCardMovementTransactionDate
} from '../GiftCardActions';

// Components
import {NoData} from 'components';
import {GiftCardMovement} from '../components/GiftCardMovement';

// Resources
import {strings} from 'resources/locales/i18n';
import {Texts} from 'resources/styles';


class GiftCardMovementsContainer extends Component {

  componentDidMount() {
    this._apiGetGiftCardMovements();
  };

  render() {
    const { dataGiftCardMovements, isLoading } = this.props;

    return (
      <View style={styles.container}>
        <FlatList
          data={dataGiftCardMovements}
          refreshing={isLoading}
          onRefresh={this._onFlatListRefresh}
          keyExtractor={ (item, index) => index.toString() }
          renderItem={ ({ item }) => this._renderItem(item) }
          ListEmptyComponent={!isLoading && this._renderEmptyList}
        />
      </View>
    );
  }

  /** PRIVATE METHODS **/
  _apiGetGiftCardMovements = () => {
    const { cardNumber } = this.props;
    this.props.apiGetGiftCardMovements(cardNumber);
  };

  _onFlatListRefresh = () => {
    this._apiGetGiftCardMovements();
  };

  _renderEmptyList = () => {
    return (
      <NoData textStyle={ [Texts.textNormal, Texts.alignCenter] }>
        {strings('dinoBP.emptyMovements')}
      </NoData>
    )
  };

  _renderItem = (item) => {
    const amount = getItemCardMovementAmount(item);
    const date   = getItemCardMovementTransactionDate(item);
    const id     = getItemCardMovementOrderId(item);
    const name   = getItemCardMovementName(item);

    return (
      <GiftCardMovement
        name={name}
        id={id}
        date={date}
        amount={amount}
      />
    )
  };
}

const styles = StyleSheet.create({
  container: {
    flex: 1
  }
});

const mapStateToProps = ({ GiftCardReducer, UserReducer }) => {
  const { dataGiftCardMovements, isLoading } = GiftCardReducer;
  const { accessToken, storeCode } = UserReducer;
  return {
    dataGiftCardMovements, isLoading,
    accessToken, storeCode
  }
};

const mapStateToPropsAction = {
  apiGetGiftCardMovements,
};

export default connect(mapStateToProps, mapStateToPropsAction)(GiftCardMovementsContainer);
