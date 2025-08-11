import React, { Component, Fragment } from 'react';
import {
  CardContainer,
  Loading,
  DinoButton,
  DinoSpacer,
  DinoText,
} from '../../../components';
import { StyleSheet, View } from 'react-native';
import { strings } from '../../../resources/locales/i18n';
import Routing from '../../../Routing';
import { apiGetUnscratchedParticipations } from '../redux/actions';
import { connect } from 'react-redux';
import { Style } from '../../../resources/styles';
import Color from '../../../resources/values/Color';

class PendingScratchesCard extends Component {
  /* PRIVATE METHODS */

  _renderPendingScratches = () => {
    const { unscratchedParticipations, text_boton_scratch, accessToken } =
      this.props;
    if (!accessToken) {
      return (
        <DinoText center size="h5" fontWeight="500">
          {strings('pendingScratchesCard.notLoggedIn')}
        </DinoText>
      );
    }
    return (
      <Fragment>
        {unscratchedParticipations.length ? (
          <Fragment>
            <DinoText center size="h5">
              {strings('pendingScratchesCard.header')}
            </DinoText>
            <DinoText size="h3" fontWeight="600" center>
              {strings('pendingScratchesCard.scratchesQuantity', {
                scratchesNumber: unscratchedParticipations.length,
                scratch:
                  unscratchedParticipations.length > 1
                    ? strings('pendingScratchesCard.scratches')
                    : strings('pendingScratchesCard.scratch'),
              })}
            </DinoText>
          </Fragment>
        ) : (
          <DinoText center size="h5" fontWeight="500">
            {strings('pendingScratchesCard.noScratches')}
          </DinoText>
        )}

        {unscratchedParticipations.length > 0 ? (
          <Fragment>
            <DinoSpacer />
            <DinoButton
              buttonText={text_boton_scratch}
              onPress={() => {
                Routing.route(Routing.pendingScratches);
              }}
            />
          </Fragment>
        ) : null}
      </Fragment>
    );
  };
  _renderLoading = () => {
    return (
      <View style={styles.loadingPending}>
        <Loading transparent color={Color.primary} />
      </View>
    );
  };
  _renderError = () => {
    return (
      <DinoText>{strings('pendingScratchesCard.response.onError')}</DinoText>
    );
  };
  _renderContent = () => {
    const { unscratchedParticipations, loadingScratches, error } = this.props;

    if (loadingScratches) {
      return this._renderLoading();
    }

    if (error) {
      return this._renderError();
    }

    if (unscratchedParticipations) {
      return this._renderPendingScratches();
    }
  };
  /* COMPONENT METHODS */
  componentDidMount() {
    if (this.props.accessToken) {
      this.props.apiGetUnscratchedParticipations();
    }
  }
  render() {
    return (
      <CardContainer
        alignItemsContent={'center'}
        justifyContent={'center'}
        styles={styles.customPadding}>
        {this._renderContent()}
      </CardContainer>
    );
  }
}

const styles = StyleSheet.create({
  customPadding: {
    paddingVertical: Style.UNIT * 0.5,
  },
  loadingPending: {
    paddingVertical: '25%',
  },
});
const mapStateToProps =
  state =>
  ({ ScratchesReducer, AppReducer, UserReducer }) => {
    const { unscratchedParticipations, loadingScratches, error } =
      ScratchesReducer;

    const { accessToken } = UserReducer;
    const {
      anniversary2020: { text_boton_scratch },
    } = AppReducer;
    return {
      unscratchedParticipations,
      loadingScratches,
      error,
      text_boton_scratch,
      accessToken,
    };
  };

const mapStateToPropsAction = {
  apiGetUnscratchedParticipations,
};

export default connect(
  mapStateToProps,
  mapStateToPropsAction,
)(PendingScratchesCard);
