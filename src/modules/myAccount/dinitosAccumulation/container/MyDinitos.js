/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect } from 'react';
import { DinoSpacer, DinoText, Loading, ScreenContainer } from 'components';
import Color from 'resources/values/Color';
import {
  AboutToExpireComponent,
  HistoryContainer,
} from 'modules/myAccount/dinitosAccumulation/components';
import {
  apiGetTotalDinitos,
  apiGetHistoryDinitosTable,
  apiGetDinitiosAboutToExpire,
  setMyDinitosState,
} from 'modules/myAccount/dinitosAccumulation/redux';
import { setCmsState } from 'modules/cms/CmsActions';
import { connect } from 'react-redux';
import { useMyDinitosActions, useTableActions } from '../hooks';
import { strings } from 'resources/locales/i18n';
import { View } from 'react-native';
import { styles } from 'modules/myAccount/dinitosAccumulation/styles';

const MyDinitos = props => {
  const {
    textDinitosHistory,
    dinitosTotal,
    aboutToExpireData,
    isLoadingDinitosTotal,
    isLoadingAboutToExpireData,
  } = props;
  const {
    _setDatesModalIsOpen,
    _setFiltersModalIsOpen,
    _setDataState,
    _getAllDinitosData,
    _getHistoryContainerReducer,
    _setCmsState,
  } = useMyDinitosActions(props);

  const tableActions = useTableActions(props);

  const historyContainerReducer = _getHistoryContainerReducer();

  const historyContainerProps = {
    ...historyContainerReducer,
    ...tableActions,
    _setDatesModalIsOpen,
    _setFiltersModalIsOpen,
    _setDataState,
  };

  useEffect(() => {
    _getAllDinitosData();
  }, []);

  return (
    <ScreenContainer>
      <DinoSpacer />
      {/* Dinitos resume */}
      <DinoText color={Color.second} size="h4" fontWeight="600">
        {textDinitosHistory?.main_title}
      </DinoText>
      <DinoSpacer />

      {/* Dinitos balance */}
      {isLoadingDinitosTotal ? (
        <View style={styles.loaderContent}>
          <Loading color={Color.primary} />
        </View>
      ) : (
        <>
          <DinoText color={Color.primary} size="h2" fontWeight="600">
            {strings('dinitosAccumulation.balance', { qty: dinitosTotal || 0 })}
          </DinoText>
          <DinoSpacer />
        </>
      )}

      {/* Content */}

      {/* About to expire block */}
      <AboutToExpireComponent
        isLoadingAboutToExpireData={isLoadingAboutToExpireData}
        dinitosQty={aboutToExpireData?.available_dinitos}
        dateToExpire={aboutToExpireData?.expiration_date}
        aboutToExpireText={textDinitosHistory?.text_to_expire}
        urlTextOnboarding={textDinitosHistory?.text_url_onboarding}
        cmsBlockId={textDinitosHistory?.cms_block_id_onboarding}
        setCmsState={_setCmsState}
      />

      {/* Dinitos History */}
      <DinoText color={Color.second} size="h4" fontWeight="600">
        {textDinitosHistory?.title}
      </DinoText>
      <DinoSpacer />

      {/* History filters and containers */}
      <HistoryContainer {...historyContainerProps} />
    </ScreenContainer>
  );
};

const mapDispatchToProps = {
  apiGetTotalDinitos,
  apiGetHistoryDinitosTable,
  apiGetDinitiosAboutToExpire,
  setMyDinitosState,
  setCmsState,
};

const mapStateToProps = ({ AppReducer, MyDinitosReducer }) => {
  const { filterDinitosHistory, textDinitosHistory } = AppReducer;

  return {
    ...MyDinitosReducer,
    filterDinitosHistory,
    textDinitosHistory,
  };
};
export default connect(mapStateToProps, mapDispatchToProps)(MyDinitos);
