import React, { Component } from 'react';
import { View, StyleSheet } from 'react-native';

/* Container components */
import CarouselScratches from '../components/CarouselPendingScratches/CarouselScratches';

/* UI components */
import { DinoText, Loading, ScreenContainer } from '../../../components';

/* Redux */
import { connect } from 'react-redux';
import {
  apiGetAccumulatedParticipations,
  apiGetUnscratchedParticipations,
  setClearScratchesError,
  clearRegisterState,
} from '../redux/actions';

/* Helpers */
import { strings } from '../../../resources/locales/i18n';
import Color from '../../../resources/values/Color';

class PendingScratches extends Component {
  /* PRIVATE METHODS */
  _renderLoading = () => {
    return (
      <View style={styles.loadingStyles}>
        <Loading transparent color={Color.primary} />
      </View>
    );
  };

  _renderError = () => {
    return (
      <View style={styles.errorStyles}>
        <DinoText center size="h4" fontWeight="500" color={Color.redError}>
          {strings('pendingScratchesCarousel.response.onError')}
        </DinoText>
      </View>
    );
  };

  _renderCarousel = () => {
    return <CarouselScratches />;
  };

  _renderContent = () => {
    const { loadingScratches, unscratchedParticipations, error } = this.props;

    if (loadingScratches) {
      return this._renderLoading();
    }

    if (error) {
      return this._renderError();
    }

    if (unscratchedParticipations) {
      return this._renderCarousel();
    }
  };

  /* COMPONENT METHODS */
  componentDidMount() {
    this.props.apiGetUnscratchedParticipations();
  }

  componentWillUnmount() {
    this.props.clearRegisterState();
    this.props.apiGetUnscratchedParticipations();
    this.props.apiGetAccumulatedParticipations();
  }

  render() {
    return (
      <ScreenContainer alignItems={'center'} paddingHorizontal={0}>
        {this._renderContent()}
      </ScreenContainer>
    );
  }
}

const styles = StyleSheet.create({
  loadingStyles: {
    flex: 1,
  },
  errorStyles: {
    flex: 1,
    justifyContent: 'center',
  },
});
const mapStateToProps =
  state =>
  ({ ScratchesReducer }) => {
    const { unscratchedParticipations, loadingScratches, error, scratchError } =
      ScratchesReducer;

    return {
      unscratchedParticipations,
      loadingScratches,
      error,
      scratchError,
    };
  };

const mapStateToPropsAction = {
  apiGetAccumulatedParticipations,
  apiGetUnscratchedParticipations,
  setClearScratchesError,
  clearRegisterState,
};

export default connect(
  mapStateToProps,
  mapStateToPropsAction,
)(PendingScratches);
