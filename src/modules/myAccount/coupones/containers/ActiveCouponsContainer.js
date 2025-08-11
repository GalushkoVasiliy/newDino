import React, { Component } from 'react';
import { StyleSheet, View, FlatList } from 'react-native';
import { connect } from 'react-redux';

// Actions
import {
  apiGetCoupons,
  apiPostCouponsActivateCoupon,
  setActiveCoupon,
  setCouponsState,
} from '../CouponsActions';
import { apiPostCartCoupon } from 'modules/checkout/CheckoutAction';

// Resources
import { Style, Texts } from '../../../../resources/styles';
import { NoData } from '../../../../components';
import { strings } from '../../../../resources/locales/i18n';
import CouponsManager from '../managers/CouponsManager';
import Routing from '../../../../Routing';
import { CouponItemCard } from '../components/CouponItemCard';

class ActiveCouponsContainer extends Component {
  state = { isLoading: true };

  async componentDidMount() {
    await this._apiGetCoupons();
    this.setState({ isLoading: false });
    this.props.setCouponsState({ prop: 'fromCheckout', value: false });
    this._scrollToItem();
  }

  componentWillUnmount() {
    this._apiGetCoupons();
  }

  render() {
    return <View style={styles.container}>{this.renderCouponsList()}</View>;
  }

  getItemLayout = (data, index) => ({
    length: 260 + Style.PADDING,
    offset: (260 + Style.PADDING) * index,
    index,
  });

  renderCouponsList() {
    const { couponsActiveData, isLoadingGetActiveCoupons } = this.props;

    return (
      <FlatList
        ref={ref => {
          this.flatListRef = ref;
        }}
        extraData={this.props || this.state}
        data={this.state.isLoading ? [] : couponsActiveData}
        refreshing={isLoadingGetActiveCoupons}
        onRefresh={() => this._apiGetCoupons()}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item, index }) => this._renderItem(item, index)}
        ListEmptyComponent={!this.state.isLoading && this._renderEmptyList()}
        getItemLayout={this.getItemLayout}
        ItemSeparatorComponent={() => (
          <View style={{ height: Style.PADDING }} />
        )}
        ListFooterComponent={() => {
          return <View style={{ paddingBottom: Style.PADDING }} />;
        }}
      />
    );
  }

  /** PRIVATE METHODS **/
  _apiGetCoupons = async () => {
    const { name } = this.props;
    await this.props.apiGetCoupons(false, name === Routing.couponsGroup);
  };

  _apiPostCartCoupon = (couponCode, removeCoupon) => {
    this.props.apiPostCartCoupon(this.props, couponCode, removeCoupon);
  };

  _apiPostCouponsActivateCoupon = (
    couponNumber,
    activateStatus,
    isMagentoCoupon,
  ) => {
    this.props.setActiveCoupon({
      couponNumber,
      activateStatus,
    });

    if (isMagentoCoupon) {
      const deleteCoupon = !activateStatus; //* If magento coupon is disabled (false), we delete it (true)
      this._apiPostCartCoupon(couponNumber, deleteCoupon);
      return;
    }
    this.props.apiPostCouponsActivateCoupon(couponNumber, activateStatus);
  };

  _renderItem = item => {
    const { homaiConfig } = this.props;
    const name = CouponsManager.getName(item);
    const sortDescription = CouponsManager.getShortDescription(item);
    const longDescription = CouponsManager.getLongDescription(item);
    const image = CouponsManager.getImage(item);
    const endDate = CouponsManager.getEndDate(item);
    const startDate = CouponsManager.getStartDate(item);
    const code = CouponsManager.getCode(item);
    const active = CouponsManager.getManualSelection(item);
    const balance = CouponsManager.getBalance(item);
    const realm = CouponsManager.getRealm(item);
    const isMagentoCoupon = CouponsManager.getIsMagentoCoupon(item);
    return (
      <CouponItemCard
        name={name}
        sortDescription={sortDescription}
        longDescription={longDescription}
        image={image}
        endDate={endDate}
        code={code}
        active={active}
        balance={balance}
        realm={realm}
        startDate={startDate}
        isActive={item?.is_active}
        onPressSwitch={newValue =>
          this._apiPostCouponsActivateCoupon(code, newValue, isMagentoCoupon)
        }
        defaultImage={CouponsManager.getDefaultCouponImage(homaiConfig)}
      />
    );
  };

  _renderEmptyList = () => {
    return (
      <NoData textStyle={[Texts.textNormal, Texts.alignCenter]}>
        {strings('coupon.emptyListEnable')}
      </NoData>
    );
  };

  async _scrollToItem() {
    const { couponsActiveData, couponsId } = this.props;

    // Active Coupon
    // const couponsId = "9501004556300010021051221081215447871"
    // Disable Coupon
    // const couponsId = "9501004556300010021051221081264096265"

    if (!couponsId) {
      return;
    }

    let elementFind = null;
    let elementIndex = null;

    if (couponsActiveData && couponsActiveData.length > 0) {
      couponsActiveData.map((item, index) => {
        if (CouponsManager.getCode(item) === couponsId) {
          elementFind = item;
          elementIndex = index;
        }
      });
    }

    if (!elementFind) {
      Routing.route(Routing.myAccountDisableCoupons);
    }

    if (elementFind && elementIndex) {
      setTimeout(() => {
        if (this.flatListRef && this.flatListRef.scrollToIndex) {
          this.flatListRef.scrollToIndex({
            animated: true,
            index: elementIndex,
          });
        }
      }, 1000);
    }
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    //marginBottom: Style.PADDING,
    marginTop: Style.PADDING,
  },
});

const mapStateToProps = ({ AppReducer, CouponsReducer, UserReducer }) => {
  const { homaiConfig } = AppReducer;
  const { couponsActiveData, isLoadingGetActiveCoupons, isLoadingGetCoupons } =
    CouponsReducer;
  const { accessToken, storeCode } = UserReducer; //* They're needed by apiPostCartCoupon to make api call passing them by props
  return {
    homaiConfig,
    couponsActiveData,
    isLoadingGetActiveCoupons,
    isLoadingGetCoupons,
    accessToken,
    storeCode,
  };
};

const mapStateToPropsAction = {
  apiGetCoupons,
  apiPostCartCoupon,
  apiPostCouponsActivateCoupon,
  setActiveCoupon,
  setCouponsState,
};

export default connect(
  mapStateToProps,
  mapStateToPropsAction,
)(ActiveCouponsContainer);
