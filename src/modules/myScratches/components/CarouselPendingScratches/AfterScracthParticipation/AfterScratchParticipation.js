import React, { Component } from 'react';
import { Platform, ScrollView, StyleSheet, View } from 'react-native';
import { connect } from 'react-redux';
import { DinoSpacer, DinoText } from '../../../../../components';
import { PrizeDiscoveredBanner } from './PrizeDiscoveredBanner';
import { strings } from '../../../../../resources/locales/i18n';
import RegisterCodeForm from '../../RegisterCodeForm/RegisterCodeForm';
import { RaffleCard } from '../../common';
import Color from '../../../../../resources/values/Color';
import { setAssociatedParticipation } from '../../../redux/actions';

const ContenWrapper = ({ children }) => {
  return <View style={styles.contentWrapper}>{children}</View>;
};
class AfterScratchParticipation extends Component {
  /* PRIVATE METHODS */
  _renderSubtitle = () => {
    const { isAssociated, participationId } = this.props;
    return (
      <ContenWrapper>
        <DinoText>
          {isAssociated
            ? strings(
                'pendingScratchesCarousel.afterParticipation.afterRegister',
                {
                  codeNumber: participationId,
                },
              )
            : strings('pendingScratchesCarousel.afterParticipation.content')}
        </DinoText>
      </ContenWrapper>
    );
  };

  _renderForm = () => {
    const { participationId, isAssociated } = this.props;
    return (
      !isAssociated && (
        <ContenWrapper>
          <RegisterCodeForm
            onSuccessRegister={() => {
              this.props.setAssociatedParticipation(participationId);
            }}
            codeFromParams={participationId}
          />
          <DinoText>
            {strings(
              'pendingScratchesCarousel.afterParticipation.footer.beforeAssociation',
            )}
          </DinoText>
        </ContenWrapper>
      )
    );
  };

  _renderFooter = () => {
    const { finalRaffle } = this.props;
    return (
      <ContenWrapper>
        <DinoText size="small">
          {strings(
            'pendingScratchesCarousel.afterParticipation.footer.paragraph1',
            {
              finalRaffle,
            },
          )}
        </DinoText>
      </ContenWrapper>
    );
  };
  render() {
    const { hasPrize, prizeName, weeklyRaffle } = this.props;
    return (
      <View style={styles.containterStyle}>
        <ScrollView contentContainerStyle={styles.scrollView}>
          <PrizeDiscoveredBanner hasPrize={hasPrize} prizeName={prizeName} />
          <View>
            <DinoSpacer />
            {this._renderSubtitle()}
            <DinoSpacer />
            <RaffleCard>
              <DinoText center color={Color.primary} size="h4" fontWeight="600">
                {weeklyRaffle}
              </DinoText>
            </RaffleCard>
            <DinoSpacer />
            {this._renderForm()}
            <DinoSpacer />
            {this._renderFooter()}
          </View>
        </ScrollView>
      </View>
    );
  }
}

const styles = StyleSheet.create({
  containterStyle: {
    marginTop: '3%',
    height: '45%',
    width: '100%',
  },
  scrollView: {
    flexGrow: 1,
    paddingBottom: Platform.OS === 'ios' ? '27%' : '30%',
  },
  contentWrapper: {
    paddingHorizontal: '5%',
  },
});
const mapStateToProps =
  state =>
  ({ RegisterCodeReducer, AppReducer }) => {
    const { success } = RegisterCodeReducer;
    const {
      anniversary2020: { final_promotion_title, text_weekly_promotion_header },
    } = AppReducer;
    return {
      success,
      finalRaffle: final_promotion_title,
      weeklyRaffle: text_weekly_promotion_header,
    };
  };

const mapStateToPropsAction = {
  setAssociatedParticipation,
};

export default connect(
  mapStateToProps,
  mapStateToPropsAction,
)(AfterScratchParticipation);
