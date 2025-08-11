/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect } from 'react';
import {
  apiGetPromotion,
  clearPromotion,
} from '../../promotion/PromotionActions';
import { FlatList, SafeAreaView, View } from 'react-native';
import { DinoSpacer, Loading } from '../../../components';
import {
  EmptyList,
  PromotionAppliedItem,
  TotalDiscounts,
  HeaderBox,
} from './components';
import { usePromotionActions } from './hooks';
import { connect } from 'react-redux';
import { styles } from './LightBoxPromotionCart.style';

const LightBoxPromotionCart = props => {
  const { dataPromotion, isLoadingPromotion } = props;

  const { _apiGetPromotion, _clearPromotion, _close } =
    usePromotionActions(props);

  useEffect(() => {
    _clearPromotion();
    _apiGetPromotion();
  }, []);

  return (
    <SafeAreaView style={styles.containerSafeArea}>
      <View style={styles.container}>
        <View style={styles.containerContent}>
          <HeaderBox onClose={_close} />
          <DinoSpacer />
          {isLoadingPromotion ? (
            <Loading />
          ) : (
            <FlatList
              contentContainerStyle={styles.containerFlatList}
              data={dataPromotion}
              removeClippedSubviews
              refreshing={isLoadingPromotion}
              onRefresh={_apiGetPromotion}
              keyExtractor={(item, index) => index.toString()}
              renderItem={({ item, index }) => (
                <PromotionAppliedItem
                  key={`promotion-item-${index}`}
                  item={item}
                />
              )}
              ListEmptyComponent={!isLoadingPromotion && <EmptyList />}
              ListFooterComponent={
                dataPromotion?.length && (
                  <TotalDiscounts dataPromotion={dataPromotion} />
                )
              }
            />
          )}
        </View>
      </View>
    </SafeAreaView>
  );
};
const mapStateToProps = ({ CartReducer, UserReducer, PromotionReducer }) => {
  const { cart } = CartReducer;
  const { accessToken, storeCode } = UserReducer;
  const { dataPromotion, isLoadingPromotion } = PromotionReducer;
  return {
    cart,
    accessToken,
    storeCode,
    dataPromotion,
    isLoadingPromotion,
  };
};

const mapStateToPropsAction = {
  apiGetPromotion,
  clearPromotion,
};

export default connect(
  mapStateToProps,
  mapStateToPropsAction,
)(LightBoxPromotionCart);
