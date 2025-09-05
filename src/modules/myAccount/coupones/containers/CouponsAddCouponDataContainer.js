import React, { Component } from 'react';
import { Button } from '@rneui/themed';
import {
  StyleSheet,
  Text,
  View,
  FlatList,
  Platform,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { connect } from 'react-redux';

// Actions
import {
  apiPostCouponsAssignCoupon,
  clearCouponFormData,
  setCouponsState,
} from '../CouponsActions';

// Components
import { Loading } from 'components';
import { CouponCard } from '../components/CouponCard';
import CouponDataForm from '../components/CouponDataForm';

// Containers

// Resources
import { Buttons, Style, Texts } from 'resources/styles';
import Color from 'resources/values/Color';
import { getAsset } from '../../../../resources/assets/assets';
import Routing from 'Routing';
import { strings } from 'resources/locales/i18n';

class CouponsAddCouponDataContainer extends Component {
  state = {
    assets: getAsset(),
  };

  componentWillUnmount() {
    this._clearCouponFormData();
  }

  render() {
    const { couponNumber } = this.props;

    return (
      <ScrollView style={styles.container}>
        <Text style={[Texts.title, Texts.alignLeft, styles.textTitle]}>
          <Text style={[Texts.title, Texts.alignLeft, styles.textTitle]}>
            {strings('coupon.addNew')}
          </Text>
        </Text>
        <CouponCard couponNumber={couponNumber} style={styles.card} />
        {this.renderForm()}
        {this.renderButton()}
      </ScrollView>
    );
  }

  renderButton() {
    const {
      isLoadingPostAssignCoupon,
      isLoadingGetAppliedCoupons,
      isLoadingGetNotAppliedCoupons,
    } = this.props;

    const loadingState =
      isLoadingPostAssignCoupon ||
      isLoadingGetAppliedCoupons ||
      isLoadingGetNotAppliedCoupons;

    return (
      <Button
        title={!isLoadingPostAssignCoupon ? strings('coupon.addCoupon') : ''}
        containerViewStyle={[
          Buttons.containerButtonAllWidth,
          styles.containerButton,
        ]}
        titleStyle={{
          textAlign: 'center',
          width: '100%',
        }}
        loadingStyle={{
          width: '100%',
          textAlign: 'center',
        }}
        buttonStyle={Buttons.buttonPrimary}
        textStyle={[Buttons.buttonText, Texts.textColorWhite]}
        color={Color.white}
        loading={loadingState}
        onPress={!loadingState ? () => this._onPressCouponAdd() : null}
      />
    );
  }

  renderForm() {
    const { couponNumber, error } = this.props;

    return (
      <CouponDataForm
        coupon={couponNumber}
        error={error}
        onValueChange={this._handleValueChange}
        assets={this.state.assets}
      />
    );
  }

  renderLoading() {
    return (
      <View style={styles.containerLoading}>
        <Loading transparent={true} visible={true} />
      </View>
    );
  }

  /** PRIVATE METHODS **/
  _onPressCouponAdd() {
    this.props.apiPostCouponsAssignCoupon();
  }

  _clearCouponFormData() {
    this.props.clearCouponFormData();
  }

  _goBack() {
    Routing.pop();
  }

  _handleValueChange = (prop, value) => {
    this.props.setCouponsState({ prop, value });
  };

  _handleViewChange(route) {
    Routing.route(route);
  }
}

/** STYLES **/
const styles = StyleSheet.create({
  card: {
    marginTop: 10,
  },
  container: {
    flex: 1,
    marginTop: 0,
    padding: Style.PADDING,
  },
  containerButton: {
    marginTop: 20,
    marginBottom: 50,
  },
  containerLoading: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textTitle: {
    color: Color.second,
  },
});

const mapStateToProps = ({ CouponsReducer }) => {
  const {
    couponNumber,
    isLoadingPostAssignCoupon,
    error,
    isLoadingGetAppliedCoupons,
    isLoadingGetNotAppliedCoupons,
  } = CouponsReducer;
  return { couponNumber, isLoadingPostAssignCoupon, error };
};

const mapStateToPropsAction = {
  apiPostCouponsAssignCoupon,
  clearCouponFormData,
  setCouponsState,
};

export default connect(
  mapStateToProps,
  mapStateToPropsAction,
)(CouponsAddCouponDataContainer);
