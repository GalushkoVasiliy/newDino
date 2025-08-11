import React, { Component } from 'react';
import {
  StyleSheet,
  Text,
  View,
  FlatList,
  TouchableOpacity,
} from 'react-native';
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
import Color from '../../../../resources/values/Color';
import { CouponItemCard } from '../components/CouponItemCard/CouponItemCard';

class CouponsContainer extends Component {
  state = {
    idSelect: 0,
  };

  async componentDidMount() {
    await this._apiGetCoupons(false);
    await this._apiGetCoupons(true);
    this._scrollToItem();
  }

  render() {
    const { couponsActiveData } = this.props;

    const ActiveCouponList = () => this.renderCouponsList(couponsActiveData);

    return (
      <>
        {/* {hideDisableCoupons ? */}
        <ActiveCouponList />
        {/* : */}
        {/* <ScrollableTabView
            onChangeTab={({ i }) => this._handleIndexChange(i)}
            renderTabBar={() => <TabBar />}
          >
            <ActiveCouponList tabLabel={strings('coupon.current')} />
            <DisableCoupronList tabLabel={strings('coupon.consumed')} />
          </ScrollableTabView>
        } */}
      </>
    );
  }

  getItemLayout = (data, index) => ({
    length: 400 + Style.PADDING,
    offset: (400 + Style.PADDING) * index,
    index,
  });

  renderCouponsList(couponsData) {
    const { isLoadingGetActiveCoupons, isLoadingGetDisableCoupons } =
      this.props;
    const { idSelect } = this.state;

    const isLoadingGetCoupons =
      idSelect === 0 ? isLoadingGetActiveCoupons : isLoadingGetDisableCoupons;

    return (
      <View style={styles.container}>
        <FlatList
          ref={ref => {
            this.flatListRef = ref;
          }}
          extraData={this.props || this.state}
          data={couponsData}
          refreshing={isLoadingGetCoupons}
          onRefresh={() => this._handleIndexChange(idSelect)}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({ item, index }) => this._renderItem(item, index)}
          ListEmptyComponent={!isLoadingGetCoupons && this._renderEmptyList()}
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

  renderSingleTab(tabText, index, props) {
    const { idSelect } = this.state;
    const backgroundColor = idSelect === index ? Color.primary : Color.white;
    const textColor = idSelect === index ? Color.white : Color.primary;
    const borderStyle =
      index === 0
        ? { borderTopLeftRadius: 4, borderBottomLeftRadius: 4 }
        : { borderTopRightRadius: 4, borderBottomRightRadius: 4 };
    return (
      <TouchableOpacity
        key={index}
        onPress={() => props.goToPage(index)}
        style={[
          { backgroundColor: backgroundColor },
          styles.buttonTab,
          borderStyle,
        ]}>
        <Text style={{ color: textColor, fontWeight: 'bold' }}>{tabText}</Text>
      </TouchableOpacity>
    );
  }

  renderTabBar(props) {
    return (
      <View style={[styles.tabs, props?.style]}>
        {props.tabs.map((tabText, index) => {
          return <>{this.renderSingleTab(tabText, index, props)}</>;
        })}
      </View>
    );
  }

  /** PRIVATE METHODS **/
  _apiGetCart = () => {
    this.props.apiGetCart(this.props);
  };

  _apiGetCoupons = async used => {
    await this.props.apiGetCoupons(used);
  };

  _apiPostCouponsActivateCoupon = (couponNumber, activateStatus) => {
    this.props.setActiveCoupon({ couponNumber, activateStatus });
    this.props.apiPostCouponsActivateCoupon(couponNumber, activateStatus);
  };

  async _handleIndexChange(index) {
    await this.setState({ idSelect: index });

    if (index === 0) {
      this._apiGetCoupons(false);
    } else {
      this._apiGetCoupons(true);
    }
  }

  _renderItem = item => {
    const { homaiConfig } = this.props;
    const name = CouponsManager.getName(item);
    const sortDescription = CouponsManager.getShortDescription(item);
    const longDescription = CouponsManager.getLongDescription(item);
    const image = CouponsManager.getImage(item);
    const endDate = CouponsManager.getEndDate(item);
    const code = CouponsManager.getCode(item);
    const active = CouponsManager.getManualSelection(item);
    const balance = CouponsManager.getBalance(item);
    const realm = CouponsManager.getRealm(item);

    if (this.state.idSelect === 0) {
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
          onPressSwitch={newValue =>
            this._apiPostCouponsActivateCoupon(code, newValue)
          }
          defaultImage={CouponsManager.getDefaultCouponImage(homaiConfig)}
        />
      );
    }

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
        defaultImage={CouponsManager.getDefaultCouponImage(homaiConfig)}
        isCouponDisabled
      />
    );
  };

  _renderEmptyList = () => {
    const { idSelect } = this.state;

    return (
      <NoData textStyle={[Texts.textNormal, Texts.alignCenter]}>
        {idSelect === 0
          ? strings('coupon.emptyListEnable')
          : strings('coupon.emptyListDisable')}
      </NoData>
    );
  };

  async _scrollToItem() {
    const { couponsActiveData, couponsDisableData, couponsId } = this.props;

    if (!couponsId) {
      return;
    }

    let idSelect = 0;
    let elementFind = null;
    let elementIndex = null;

    if (couponsActiveData && couponsActiveData.length !== 1) {
      couponsActiveData.map((item, index) => {
        if (CouponsManager.getCode(item) === couponsId) {
          idSelect = 0;
          elementFind = item;
          elementIndex = index;
        }
      });
    }

    if (couponsDisableData && couponsDisableData.length !== 1) {
      couponsDisableData.map((item, index) => {
        if (CouponsManager.getCode(item) === couponsId) {
          idSelect = 1;
          elementFind = item;
          elementIndex = index;
        }
      });
    }

    if (elementFind && elementIndex) {
      await this.setState({ idSelect });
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
  buttonTab: {
    display: 'flex',
    width: '50%',
    height: 50,
    borderWidth: 1,
    borderColor: Color.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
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
    couponsActiveData,
    couponsDisableData,
    isLoadingGetActiveCoupons,
    isLoadingGetDisableCoupons,
    isLoadingGetCoupons,
  } = CouponsReducer;
  return {
    homaiConfig,
    couponsActiveData,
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
)(CouponsContainer);
