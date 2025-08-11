import { Loading } from 'components';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import Color from 'resources/values/Color';
import { DinitosAboutToExpire } from './DinitosAboutToExpire';
import { ExplanationButton } from './ExplanationButton';

export const AboutToExpireComponent = ({
  isLoadingAboutToExpireData = false,
  dinitosQty = 0,
  aboutToExpireText = '',
  dateToExpire = '',
  urlTextOnboarding = '',
  cmsBlockId = '',
  setCmsState = () => {},
}) => {
  return (
    <>
      {isLoadingAboutToExpireData ? (
        <View style={styles.loaderContent}>
          <Loading color={Color.primary} />
        </View>
      ) : (
        <DinitosAboutToExpire
          aboutToExpireText={aboutToExpireText}
          dinitosQty={dinitosQty}
          dataToExpire={dateToExpire}
        />
      )}
      {/* CMS explanation */}
      <ExplanationButton
        explanationText={urlTextOnboarding}
        dinitosCmsBlock={cmsBlockId}
        setCmsState={setCmsState}
      />
    </>
  );
};

const styles = StyleSheet.create({
  loaderContent: {
    height: '10%',
  },
});
