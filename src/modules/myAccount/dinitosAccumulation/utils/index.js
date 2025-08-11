export const loadingType = {
  LOADING_DINITOS: 'isLoadingDinitosTotal',
  LOADING_HISTORY: 'isLoadingHistoryTableData',
  LOADING_EXPIRE: 'isLoadingAboutToExpireData',
};
export const errorType = {
  ERROR_DINITOS: 'errorDinitosTotal',
  ERROR_HISTORY: 'errorHistoryTableData',
  ERROR_EXPIRE: 'errorAboutToExpireData',
};

export const dinitosType = {
  POSITION: '-1',
  ACUMMULATION: '0',
  REDEEMED: '1',
  EXPIRED: '2',
  REFUNDED: '3',
  DEDUCTED: '4',
};

export const dinitosNameByType = {
  [dinitosType.POSITION]: 'position',
  [dinitosType.ACUMMULATION]: 'obtained',
  [dinitosType.REDEEMED]: 'redeemed',
  [dinitosType.EXPIRED]: 'expired',
  [dinitosType.REFUNDED]: 'refunded',
  [dinitosType.DEDUCTED]: 'deducted',
};

export const replaceSeparator = date => {
  return date ? date?.split('/').join('-') : '';
};

export const replaceSeparatorLine = date => {
  return date ? date?.split('-').join('/') : '';
};

export const invertDate = date => {
  return date ? date?.split('-').reverse().join('-') : '';
};

export const deleteHourFromDate = date => {
  return date ? date?.split(' ')[0] : '';
};

export const formatedDateForTable = date => {
  return date ? replaceSeparatorLine(invertDate(deleteHourFromDate(date))) : '';
};

export const filterArrayByType = ({ arrayToFilter = [], activeFilter }) => {
  let newArray = [];

  if (!arrayToFilter?.length) {
    return [];
  }

  newArray = arrayToFilter?.filter(
    item => activeFilter === dinitosNameByType[item?.transaction_type],
  );

  if (activeFilter === dinitosNameByType[dinitosType.POSITION]) {
    newArray = arrayToFilter;
  } else {
    newArray = arrayToFilter?.filter(
      item => activeFilter === dinitosNameByType[item?.transaction_type],
    );
  }

  return newArray;
};

export const filterArrayByDateRange = ({
  arrayToFilter = [],
  startDateFilter = '',
  endDateFilter = '',
}) => {
  const startDate = invertDate(replaceSeparator(startDateFilter));
  const endDate = invertDate(replaceSeparator(endDateFilter));

  let newArray = [];
  if (!arrayToFilter?.length) {
    return [];
  }
  if (!startDate || !endDate) {
    return [];
  }

  const convertedStartDate = new Date(startDate).getTime();
  const convertedEndDate = new Date(endDate).getTime();

  newArray = arrayToFilter?.filter(item => {
    const convertedDate = new Date(
      deleteHourFromDate(item?.created_at),
    ).getTime();

    return (
      convertedDate >= convertedStartDate && convertedDate <= convertedEndDate
    );
  });

  return newArray;
};
