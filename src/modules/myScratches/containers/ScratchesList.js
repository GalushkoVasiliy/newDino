import React, { Component } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';

/* Container components */
import PendingScratchesCard from '../components/PendingScratchesCard';
import ScratchesItemsList from '../components/ScratchesItemsList/ScratchesItemsList';

/* UI Components */
import {
  DinoSpacer,
  DinoText,
  Loading,
  PaddingContainer,
} from '../../../components';

/* Redux actinos */
import { connect } from 'react-redux';
import { apiGetAccumulatedParticipations } from '../redux/actions';

/* Helpers */
import Color from '../../../resources/values/Color';
import { strings } from '../../../resources/locales/i18n';
import { Fragment } from 'react';

export class ScratchesList extends Component {
  /*  PRIVATE METHODS */

  _renderList = () => {
    const { scratchedParticipations } = this.props;
    return scratchedParticipations?.length ? (
      <Fragment>
        <DinoText size="h4" color={Color.primary} fontWeight="500" center>
          {strings('scratchesList.listTitle')}
        </DinoText>
        <ScratchesItemsList />
      </Fragment>
    ) : (
      <View style={styles.emptyParticipations}>
        <DinoText center size="h4" color={Color.primary}>
          {strings('scratchesList.emptyParticipations')}
        </DinoText>
      </View>
    );
  };

  _renderLoading = () => {
    return (
      <View>
        <DinoSpacer size={4} />
        <Loading transparent color={Color.primary} />
      </View>
    );
  };

  _renderError = () => {
    return (
      <View>
        <DinoText size="h4" color={Color.primary}>
          {strings('anniversaryScratchesScreen.response.onError')}
        </DinoText>
      </View>
    );
  };

  _renderContent = () => {
    const { loadingAccumulatedScratches, error, scratchedParticipations } =
      this.props;

    if (loadingAccumulatedScratches) {
      return this._renderLoading();
    }

    if (error) {
      return this._renderError();
    }
    if (scratchedParticipations) {
      return this._renderList();
    }
  };

  /* COMPONENT METHODS */
  async componentDidMount() {
    this.props.apiGetAccumulatedParticipations();
  }

  render() {
    return (
      <ScrollView contentContainerStyle={[styles.scrollContent]}>
        <PaddingContainer>
          <DinoSpacer size={0.5} />
          <View style={styles.pendingScratchesWrapper}>
            <PendingScratchesCard />
          </View>
          <DinoSpacer border />
          <DinoSpacer />
          {this._renderContent()}
        </PaddingContainer>
      </ScrollView>
    );
  }
}

const styles = StyleSheet.create({
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 10,
  },
  pendingScratchesWrapper: {
    width: '100%',
    alignItems: 'center',
  },
  emptyParticipations: {
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
/* Redux connection */
const mapStateToProps =
  state =>
  ({ ScratchesReducer }) => {
    const {
      allParticipations,
      scratchedParticipations,
      unscratchedParticipations,
      loadingAccumulatedScratches,
      error,
    } = ScratchesReducer;

    return {
      allParticipations,
      scratchedParticipations,
      unscratchedParticipations,
      loadingAccumulatedScratches,
      error,
    };
  };

const mapStateToPropsAction = {
  apiGetAccumulatedParticipations,
};

export default connect(mapStateToProps, mapStateToPropsAction)(ScratchesList);
