import React, {Component} from 'react';
import {FlatList, StyleSheet, Text, View} from 'react-native';
import {connect} from 'react-redux';

// Actions
import {
  apiGetDinoBPMovements,
  getDinoBPMovementDate,
  getDinoBPMovementId,
  getDinoBPMovementName,
  getDinoBPMovementAmount
} from '../DinoBPActions';

// Components
import {NoData} from 'components';
import {DinoBPMovement} from 'modules/myAccount/dinoBP/components/DinoBPMovement';

// Resources
import {strings} from 'resources/locales/i18n';
import {Style, Texts} from 'resources/styles';
import Routing from 'Routing';


class DinoBPCardMovementsContainer extends Component {

  componentDidMount() {
    this._apiGetDinoBpMovements();
  };

  render() {
    const { dataCardMovements, isLoadingDinoBP } = this.props;

    return (
      <View style={styles.container}>
        <FlatList
          data={dataCardMovements}
          refreshing={isLoadingDinoBP}
          onRefresh={this._onFlatListRefresh}
          keyExtractor={ (item, index) => index.toString() }
          renderItem={ ({ item }) => this._renderItem(item) }
          ListEmptyComponent={!isLoadingDinoBP && this._renderEmptyList}
        />
      </View>
    );
  }

  /** PRIVATE METHODS **/
  _apiGetDinoBpMovements = () => {
    const { cardId } = this.props;
    this.props.apiGetDinoBPMovements(cardId);
  };

  _onFlatListRefresh = () => {
    this._apiGetDinoBpMovements();
  };

  _onPressItem = (item) => {
    Routing.route(Routing.myAccountDinoBPMovementsDetail, {item});
  };

  _renderEmptyList = () => {
    return (
      <NoData textStyle={ [Texts.textNormal, Texts.alignCenter] }>
        {strings('dinoBP.emptyMovements')}
      </NoData>
    )
  };

  _renderItem = (item) => {
    const date   = getDinoBPMovementDate(item);
    const id     = getDinoBPMovementId(item);
    const name   = getDinoBPMovementName(item);
    const amount = getDinoBPMovementAmount(item);

    return (
      <DinoBPMovement
        name={name}
        id={id}
        date={date}
        amount={amount}
        onPress={() => this._onPressItem(item)}
      />
    )
  };
}

const styles = StyleSheet.create({
  container: {
    flex: 1
  }
});

const mapStateToProps = ({ DinoBPReducer, UserReducer }) => {
  const { dataCardMovements, isLoadingDinoBP } = DinoBPReducer;
  const { accessToken, storeCode } = UserReducer;
  return {
    dataCardMovements, isLoadingDinoBP,
    accessToken, storeCode
  }
};

const mapStateToPropsAction = {
  apiGetDinoBPMovements,
};

export default connect(mapStateToProps, mapStateToPropsAction)(DinoBPCardMovementsContainer);
