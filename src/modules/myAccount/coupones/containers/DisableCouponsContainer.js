import React, { Component } from 'react';
import { StyleSheet, View, FlatList } from 'react-native';
import { connect } from 'react-redux';

// Actions
import {
  apiGetCoupons,
  apiPostCouponsActivateCoupon,
  setActiveCoupon,
} from '../CouponsActions';

// Resources
import { Style, Texts } from '../../../../resources/styles';
import { NoData } from '../../../../components';
import { strings } from '../../../../resources/locales/i18n';
import CouponsManager from '../managers/CouponsManager';
import { CouponItemCard } from '../components/CouponItemCard/CouponItemCard';

class DisableCouponsContainer extends Component {
  componentDidMount() {
    this._apiGetCoupons(true);
    this._scrollToItem();
  }

  render() {
    return <>{this.renderCouponsList()}</>;
  }

  getItemLayout = (data, index) => ({
    length: 260 + Style.PADDING,
    offset: (260 + Style.PADDING) * index,
    index,
  });

  renderCouponsList() {
    const { couponsDisableData, isLoadingGetDisableCoupons } = this.props;

    return (
      <View style={styles.container}>
        <FlatList
          ref={ref => {
            this.flatListRef = ref;
          }}
          extraData={this.props || this.state}
          data={couponsDisableData}
          refreshing={isLoadingGetDisableCoupons}
          onRefresh={() => this._apiGetCoupons(true)}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({ item, index }) => this._renderItem(item, index)}
          ListEmptyComponent={
            !isLoadingGetDisableCoupons && this._renderEmptyList()
          }
          getItemLayout={this.getItemLayout}
          ItemSeparatorComponent={() => (
            <View style={{ height: Style.PADDING }} />
          )}
          ListFooterComponent={() => {
            return <View style={{ paddingBottom: Style.PADDING }} />;
          }}
        />
      </View>
    );
  }

  /** PRIVATE METHODS **/
  _apiGetCoupons = used => {
    this.props.apiGetCoupons(used);
  };

  _renderItem = item => {
    const { homaiConfig } = this.props;
    const name = CouponsManager.getName(item);
    const sortDescription = CouponsManager.getShortDescription(item);
    const longDescription = CouponsManager.getLongDescription(item);
    const image = CouponsManager.getImage(item);
    const endDate = CouponsManager.getEndDate(item);
    const lastUseDate = CouponsManager.getLastUseDate(item);
    const code = CouponsManager.getCode(item);
    const active = CouponsManager.getManualSelection(item);
    const balance = CouponsManager.getBalance(item);
    const realm = CouponsManager.getRealm(item);

    return (
      <CouponItemCard
        name={name}
        sortDescription={sortDescription}
        longDescription={longDescription}
        image={image}
        endDate={endDate}
        lastUseDate={lastUseDate}
        code={code}
        active={active}
        balance={balance}
        realm={realm}
        defaultImage={CouponsManager.getDefaultCouponImage(homaiConfig)}
        isCouponDisabled
      />
    );
  };

  _renderEmptyList = () => {
    return (
      <NoData textStyle={[Texts.textNormal, Texts.alignCenter]}>
        {strings('coupon.emptyListDisable')}
      </NoData>
    );
  };

  async _scrollToItem() {
    const { couponsDisableData, couponsId } = this.props;

    if (!couponsId) {
      return;
    }

    let elementFind = null;
    let elementIndex = null;

    if (couponsDisableData && couponsDisableData.length > 0) {
      couponsDisableData.map((item, index) => {
        if (CouponsManager.getCode(item) === couponsId) {
          elementFind = item;
          elementIndex = index;
        }
      });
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
  buttonTab: {},
  container: {
    flex: 1,
    marginBottom: Style.PADDING,
    marginTop: Style.PADDING,
  },
  tabs: {
    width: Style.DEVICE_WIDTH,
    paddingTop: Style.PADDING,
    paddingHorizontal: Style.PADDING,
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

const mapStateToProps = ({ AppReducer, CouponsReducer }) => {
  const { homaiConfig } = AppReducer;
  const {
    couponsDisableData,
    isLoadingGetActiveCoupons,
    isLoadingGetDisableCoupons,
    isLoadingGetCoupons,
  } = CouponsReducer;
  return {
    homaiConfig,
    couponsDisableData,
    isLoadingGetActiveCoupons,
    isLoadingGetDisableCoupons,
    isLoadingGetCoupons,
  };
};

const mapStateToPropsAction = {
  apiGetCoupons,
  apiPostCouponsActivateCoupon,
  setActiveCoupon,
};

export default connect(
  mapStateToProps,
  mapStateToPropsAction,
)(DisableCouponsContainer);
