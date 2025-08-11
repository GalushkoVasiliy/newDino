/* eslint-disable react-hooks/exhaustive-deps */
import React, { Fragment, useEffect } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';

/* Container components */
import { RaffleConditionsFooter } from '../components/RaffleConditionsFooter';

/* UI components */
import {
  DinoButton,
  DinoSpacer,
  DinoText,
  PaddingContainer,
} from '../../../components';
import Routing from '../../../Routing';
import { RaffleCard } from '../components/common/RaffleCard';
import RegisterCodeForm from '../components/RegisterCodeForm/RegisterCodeForm';
import { ResponseCodeType } from '../components/RegisterCodeForm/utils';

/* Redux actions */
import { connect } from 'react-redux';
import {
  apiGetAccumulatedParticipations,
  clearRegisterState,
  setCodeForm,
} from '../redux/actions';
/* Helper */
import { strings } from '../../../resources/locales/i18n';
import Color from '../../../resources/values/Color';

const UnregisterScratchComponent = ({ code, raffleType }) =>
  code ? (
    <DinoText>
      {strings('registerCodeForRaffle.withCodeParagraph1', {
        code,
        raffleType,
      })}
    </DinoText>
  ) : (
    <Fragment>
      <DinoText size="h5" fontWeight="600">
        {strings('registerCodeForRaffle.subtitle')}
      </DinoText>
      <DinoSpacer size={0.5} />
      <DinoText>
        {strings('registerCodeForRaffle.paragraph1', {
          raffleType,
        })}
      </DinoText>
    </Fragment>
  );

const SuccesRegisterComponent = ({ code }) => (
  <DinoText>
    {strings('registerCodeForRaffle.successReegisterText', { code })}
  </DinoText>
);
const ButtonAfterSuccess = props => {
  return (
    <View>
      <DinoSpacer />
      <DinoButton
        type="outlined"
        buttonText={strings(
          'registerCodeForRaffle.buttonOptions.backToParticipations',
        )}
        onPress={() => {
          props?.clearRegisterState();
          Routing.pop();
        }}
      />
    </View>
  );
};
const RegisterCodeForRaffle = props => {
  const {
    code,
    success,
    associateToRaffleText,
    finalRaffle,
    weeklyRaffle,
    formCode,
  } = props;

  const codeToRender = code || formCode || 'XXXX';

  useEffect(() => {
    return () => {
      props?.clearRegisterState();
      props?.apiGetAccumulatedParticipations();
    };
  }, []);

  return (
    <View style={styles.screenContainer}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <PaddingContainer>
          <DinoSpacer />
          <View style={styles.topText}>
            {success?.code === ResponseCodeType.SUCCESS ? (
              <SuccesRegisterComponent code={codeToRender} />
            ) : (
              <UnregisterScratchComponent
                code={code}
                raffleType={strings(
                  'anniversaryScratchesScreen.weeklyRaffleText',
                )}
              />
            )}
          </View>
          <DinoSpacer />
          <RaffleCard>
            <DinoText center color={Color.primary} size="h4" fontWeight="600">
              {weeklyRaffle}
            </DinoText>
          </RaffleCard>
          <DinoSpacer />
          {success?.code !== ResponseCodeType.SUCCESS && (
            <RegisterCodeForm
              associateToRaffleText={associateToRaffleText}
              codeFromParams={code}
            />
          )}
          {/* footer */}
          <RaffleConditionsFooter
            redeemByYear={finalRaffle}
            raffleType={strings('anniversaryScratchesScreen.weeklyRaffleText')}
          />

          {success?.code === ResponseCodeType.SUCCESS && (
            <ButtonAfterSuccess
              clearRegisterState={props?.clearRegisterState()}
            />
          )}
        </PaddingContainer>
      </ScrollView>
    </View>
  );
};

const mapStateToProps =
  state =>
  ({ RegisterCodeReducer, AppReducer }) => {
    const { success, formCode, goingToCms } = RegisterCodeReducer;
    const {
      anniversary2020: {
        final_promotion_title,
        text_weekly_promotion_header,
        title_register_participation,
        text_confirm_register,
      },
    } = AppReducer;
    return {
      success,
      formCode,
      finalRaffle: final_promotion_title,
      weeklyRaffle: text_weekly_promotion_header,
      titleRegisterManual: title_register_participation,
      textConfirmRegister: text_confirm_register,
      goingToCms,
    };
  };

const mapStateToPropsAction = {
  clearRegisterState,
  apiGetAccumulatedParticipations,
  setCodeForm,
};

export default connect(
  mapStateToProps,
  mapStateToPropsAction,
)(RegisterCodeForRaffle);

const styles = StyleSheet.create({
  screenContainer: {
    height: '100%',
  },
  scrollContent: { flexGrow: 1, paddingBottom: '20%' },
  topText: {
    width: '100%',
    alignItems: 'flex-start',
  },
  responseCard: {
    padding: '5%',
    backgroundColor: Color.lightGrey,
    borderRadius: 5,
  },
});
