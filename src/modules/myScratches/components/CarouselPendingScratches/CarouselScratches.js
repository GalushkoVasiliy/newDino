import React, { Component, Fragment } from 'react';
import { Platform, StyleSheet, View } from 'react-native';
import { DinoCarousel, DinoSpacer, DinoText } from '../../../../components';
import { TouchableScratch } from './TouchableScratch';
import { connect } from 'react-redux';
import {
  setUnveiledParticipation,
  apiPostScratchParticipation,
  setClearScratchesError,
  setAfterInfoRevealed,
} from '../../redux/actions';
import { strings } from '../../../../resources/locales/i18n';
import Color from '../../../../resources/values/Color';
import { CustomHeader } from './CustomHeader';
import AfterScratchParticipation from './AfterScracthParticipation/AfterScratchParticipation';

class CarouselScratches extends Component {
  constructor(props) {
    super(props);

    this.state = {
      currentIndex: 0,
    };
  }

  _renderEmptyParticipations = () => {
    return (
      <View>
        <DinoText center size="h4" color={Color.primary}>
          {strings('registerCodeForRaffle.emptyParticipations')}
        </DinoText>
      </View>
    );
  };
  renderItem = item => {
    const {
      backgroundModal,
      modalFooterText,
      notPrizeImg,
      scratchableCardImg,
      scratchModalText,
      scratchModalTitle,
    } = this.props;
    return (
      <TouchableScratch
        itemData={item}
        unveilParticipation={this.props.setUnveiledParticipation}
        apiScratchParticipation={this.props.apiPostScratchParticipation}
        loadingScratchAction={this.props.loadingScratchAction}
        clearScratchesError={this.props.setClearScratchesError}
        backgroundModal={backgroundModal}
        modalFooterText={modalFooterText}
        notPrizeImg={notPrizeImg}
        showInfoAfterReveal={this.props.setAfterInfoRevealed}
        scratchableCardImg={scratchableCardImg}
        scratchModalText={scratchModalText}
        scratchModalTitle={scratchModalTitle}
      />
    );
  };
  render() {
    const { unscratchedParticipations, carouselTitle, carsouselHeaderImg } =
      this.props;

    const currentItem = unscratchedParticipations?.find(
      (_, index) => this.state.currentIndex === index,
    );
    return unscratchedParticipations.length ? (
      <Fragment>
        {Platform.OS === 'android' && <DinoSpacer />}
        <CustomHeader
          configImgUri={carsouselHeaderImg}
          configTitle={carouselTitle || '¡RASCA Y GANA!'}
        />
        <DinoSpacer />
        <DinoCarousel
          data={unscratchedParticipations}
          renderItem={this.renderItem}
          hasPagination
          getCurrentIndex={index => this.setState({ currentIndex: index })}
          indicatorName={strings('pendingScratchesCarousel.indicator')}
        />
        {currentItem?.isUnveiled ? (
          <AfterScratchParticipation
            participationId={currentItem?.participation_id}
            hasPrize={currentItem?.has_prize}
            prizeName={currentItem?.prize}
            isAssociated={currentItem?.isAssociated}
          />
        ) : (
          <View style={styles.helperContainer}>
            <DinoSpacer />
            <DinoText fontWeight="500" center>
              {strings('pendingScratchesCarousel.helper')}
            </DinoText>
          </View>
        )}
      </Fragment>
    ) : (
      this._renderEmptyParticipations()
    );
  }
}

const styles = StyleSheet.create({
  helperContainer: {
    width: '70%',
    alignItems: 'center',
  },
});

const mapStateToProps =
  state =>
  ({ ScratchesReducer, AppReducer }) => {
    const {
      unscratchedParticipations,
      loadingScratches,
      error,
      loadingScratchAction,
    } = ScratchesReducer;

    const {
      anniversary2020: {
        background_modal,
        text_title_carrousel,
        image_section_carrousel,
        text_modal_prize,
        image_participation_without_prize,
        image_scratch,
        title_modal_scratch,
        text_modal_scratch,
      },
    } = AppReducer;
    return {
      unscratchedParticipations,
      loadingScratches,
      error,
      loadingScratchAction,
      backgroundModal: background_modal,
      carouselTitle: text_title_carrousel,
      carsouselHeaderImg: image_section_carrousel,
      modalFooterText: text_modal_prize,
      notPrizeImg: image_participation_without_prize,
      scratchableCardImg: image_scratch,
      scratchModalTitle: title_modal_scratch,
      scratchModalText: text_modal_scratch,
    };
  };

const mapStateToPropsAction = {
  setUnveiledParticipation,
  apiPostScratchParticipation,
  setClearScratchesError,
  setAfterInfoRevealed,
};

export default connect(
  mapStateToProps,
  mapStateToPropsAction,
)(CarouselScratches);
