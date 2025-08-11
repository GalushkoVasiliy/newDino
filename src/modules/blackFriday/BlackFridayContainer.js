import React, { Component } from 'react';
import {
  SafeAreaView,
  StyleSheet,
  View
} from 'react-native';
import { connect } from 'react-redux';

// Components
import BlackFridayForm from './components/BlackFridayForm';

// Resources
import Color from '../../resources/values/Color';
import {
  apiGetBlackFridayIslands,
  apiGetBlackFridayShop,
  clearDataBlackFriday,
  setBlackFridayState, validateFormBlackFriday
} from './BlackFridayActions';
import {strings} from '../../resources/locales/i18n';
import Routing from '../../Routing';

class BlackFridayContainer extends Component {

  componentWillMount() {
    this._clearDataBlackFriday();
    this._apiGetBlackFridayIslands();
    this._apiGetBlackFridayShop();
  }

  render() {
    return(
      <SafeAreaView style={styles.container}>
        <View style={styles.container}>
          {this.renderForm()}
        </View>
      </SafeAreaView>
    );
  }

  renderForm = () => {
    const {
      error, dataBlackFridayCities, dataBlackFridayIslands, idCitySelect,
      idIslandSelect, isLoadingBlackFridayIslands, isLoadingBlackFridayShop
    } = this.props;

    return (
      <View>
        <BlackFridayForm
          error={error}
          dataCities={dataBlackFridayCities}
          dataIslands={dataBlackFridayIslands}
          idCitySelect={idCitySelect}
          idIslandSelect={idIslandSelect}
          onSubmit={this._handleFormSubmit}
          onValueChange={this._handleValueChange}
          onSelectIsland={this._onSelectIsland}
          isLoading={isLoadingBlackFridayIslands || isLoadingBlackFridayShop}
        />
      </View>
    )
  };

  _apiGetBlackFridayIslands(){
    this.props.apiGetBlackFridayIslands();
  }

  _apiGetBlackFridayShop(){
    this.props.apiGetBlackFridayShop();
  }

  _clearDataBlackFriday() {
    this.props.clearDataBlackFriday();
  }

  _handleFormSubmit = () =>{
    this.props.validateFormBlackFriday()
  }

  _handleValueChange = (prop, value) => {
    this.props.setBlackFridayState({ prop, value });
  };

  _onSelectIsland = (props, value) => {
    const { dataBlackFridayIslands } = this.props;

    const dataBlackFridayCities = [];

    dataBlackFridayIslands.find((item) => {
      if (item.value === value) {
        item.cities.map((city) => {
          dataBlackFridayCities.push({value: city.value + 1, label: city.label});
        })
      }
    });

    dataBlackFridayCities.sort((a, b) => {
      if(a.label < b.label) return -1;
      if(a.label > b.label) return 1;
      return 0;
    });

    dataBlackFridayCities.unshift({value: '', label: strings("shop.selectALocation")});

    this._handleValueChange(props, value);
    this._handleValueChange('idCitySelect', "");
    this._handleValueChange('dataBlackFridayCities', dataBlackFridayCities);
  };
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Color.white
  },
});

const mapStateToProps = ({ BlackFridayReducer }) => {
  const {
    dataBlackFridayIslands, dataBlackFridayCities, idIslandSelect, idCitySelect,
    isLoadingBlackFridayIslands, isLoadingBlackFridayShop, error
  } = BlackFridayReducer;

  return {
    dataBlackFridayIslands, dataBlackFridayCities, idIslandSelect, idCitySelect,
    isLoadingBlackFridayIslands, isLoadingBlackFridayShop, error
  };
};

const mapStateToPropsAction = {
  apiGetBlackFridayIslands,
  apiGetBlackFridayShop,
  clearDataBlackFriday,
  setBlackFridayState,
  validateFormBlackFriday,
};

export default connect(mapStateToProps, mapStateToPropsAction)(BlackFridayContainer);
