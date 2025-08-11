import React from 'react';
import CouponsManager from '../../../../managers/CouponsManager';
import { COUPONS_TYPES } from '../../../../Types';
import { CouponItemCard } from '../../../../components/CouponItemCard/CouponItemCard';

/* TODO: Change this by the new CouponItem */
export const CouponAppliedItem = ({
  item,
  homaiConfig,
  postActiveCoupon = async () => {},
  couponsType = COUPONS_TYPES.APPPLIED,
}) => {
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
      onPressSwitch={async newValue =>
        await postActiveCoupon(code, newValue, isMagentoCoupon, couponsType)
      }
      defaultImage={CouponsManager.getDefaultCouponImage(homaiConfig)}
    />
  );
};
