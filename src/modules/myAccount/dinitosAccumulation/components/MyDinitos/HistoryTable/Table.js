import React from 'react';
import { FlatList, View } from 'react-native';
import { DinoSpacer, DinoText, Loading } from 'components';
import Color from 'resources/values/Color';
import { Header } from './Header';
import { Row } from './Row';
import { styles } from 'modules/myAccount/dinitosAccumulation/styles';
import { Divider } from './Divider';
import { strings } from 'resources/locales/i18n';

export const Table = ({
  tableData = [],
  onRefreshTable = () => {},
  loadingRefresh,
  isHistoryFiltered,
}) => {
  return loadingRefresh ? (
    <View style={styles.loaderTable}>
      <Loading color={Color.primary} />
    </View>
  ) : (
    <View style={styles.tableContainer}>
      <Header />
      <DinoSpacer size={0.8} border borderColor={Color.gray} />
      <DinoSpacer size={0.8} />
      <FlatList
        onRefresh={onRefreshTable}
        refreshing={loadingRefresh}
        showsVerticalScrollIndicator={false}
        data={tableData}
        keyExtractor={(item, index) => `${item?.concept}${index}`}
        renderItem={({ index, item }) => (
          <View key={`${item?.concept}${index}`}>
            <Row
              type={item?.transaction_type}
              concept={item?.concept}
              expirationDate={item?.expiration_date}
              createdAt={item?.created_at}
              dinitosQty={item?.dinitos_quantity}
            />
            {index !== tableData.length - 1 ? (
              <Divider />
            ) : (
              <DinoSpacer size={1.6} />
            )}
          </View>
        )}
        {...(isHistoryFiltered && {
          ListEmptyComponent: (
            <DinoText>
              {strings('dinitosAccumulation.filters.noDataFoundInFilter')}
            </DinoText>
          ),
        })}
      />
    </View>
  );
};
