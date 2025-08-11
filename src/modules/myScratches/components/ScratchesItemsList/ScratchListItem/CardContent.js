import React, { Fragment } from 'react';
import { StyleSheet, View } from 'react-native';
import { DinoButton, DinoSpacer, DinoText } from '../../../../../components';
import { strings } from '../../../../../resources/locales/i18n';
import Routing from '../../../../../Routing';
import Color from '../../../../../resources/values/Color';
import { Style } from '../../../../../resources/styles';

const PropertyAndDescription = ({
  property = '',
  content = '',
  propFontWeight = '400',
  contentFontWeight = '400',
}) => {
  return (
    <View style={styles.propAndDescr}>
      <DinoText
        size="small"
        fontWeight={propFontWeight}
        color={Color.primaryText}>
        {property}:{' '}
        <DinoText fontWeight={contentFontWeight} size="small">
          {content}
        </DinoText>
      </DinoText>
    </View>
  );
};

export const CardContent = ({
  code,
  date,
  weeklyRaffle,
  isInRaffle,
  associateToRaffleText,
}) => {
  return (
    <View style={styles.cardContent}>
      <PropertyAndDescription
        property={strings('scratchesList.cardTexts.infoProps.date')}
        content={date}
      />
      <DinoSpacer size={0.5} />
      <PropertyAndDescription
        property={strings('scratchesList.cardTexts.infoProps.code')}
        content={code}
      />
      <DinoSpacer size={0.5} />
      {isInRaffle ? (
        <Fragment>
          <PropertyAndDescription
            contentFontWeight="500"
            property={strings(
              'scratchesList.cardTexts.infoProps.monthlyRaffle',
            )}
            content={weeklyRaffle}
          />
          <DinoSpacer size={0.5} />
          <DinoText color={Color.primaryText} size="small" fontWeight="500">
            {strings('scratchesList.cardTexts.infoProps.inFinalRaffle')}
          </DinoText>
        </Fragment>
      ) : (
        <Fragment>
          <DinoText color={Color.primaryText} size="small" fontWeight="500">
            {strings('scratchesList.cardTexts.notInRaffleInfo')}
          </DinoText>
          <DinoSpacer size={0.5} />
          <DinoButton
            style={{ height: Style.UNIT * 2 }}
            centerText
            buttonText={
              associateToRaffleText ||
              strings('scratchesList.cardTexts.button.associateToRafffle')
            }
            textSize="p"
            onPress={() => {
              Routing.route(Routing.registerCodeForRaffle, {
                code,
                associateToRaffleText: strings(
                  'registerCodeForRaffle.buttonOptions.confirmRegister',
                ),
                title: strings('registerCodeForRaffle.withCodeTitle'),
              });
            }}
          />
        </Fragment>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  propAndDescr: {
    flexDirection: 'row',
  },
  cardContent: {
    paddingHorizontal: '3%',
  },
});
