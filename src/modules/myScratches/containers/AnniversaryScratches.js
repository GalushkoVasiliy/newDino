import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';

/* Container components */
import PendingScratchesCard from '../components/PendingScratchesCard';
import LinkWithIcon from '../components/LinkWithIcon';

/* UI components */
import {
  DinoText,
  DinoSpacer,
  DinoButton,
  PaddingContainer,
} from '../../../components';
import {
  ExclamationSign,
  GiftBox,
  LegalPaper,
  Trebol,
} from '../../../resources/assets/iconComponents';

/* Redux */
import { connect } from 'react-redux';
import { apiGetCms, setCmsState } from '../../cms/CmsActions';

/* Helpers */
import Routing from '../../../Routing';
import { strings } from '../../../resources/locales/i18n';
import { Style } from '../../../resources/styles';
import Color from '../../../resources/values/Color';

function goToLoginOrCustomRoute({ accessToken = '', route = '', params = {} }) {
  if (!accessToken) {
    Routing.route(Routing.authScene, {
      closeAfterSuccess: true,
    });
    return;
  }
  Routing.route(route, { ...params });
}
function AnniversaryScratches(props) {
  const handleOpenCms = (cmsSelect = '', screenTitle = '') => {
    //props.apiGetCms({ cmsSelect });
    props.setCmsState({ prop: 'cmsSelect', value: cmsSelect });
    Routing.route(Routing.cmsFullScreen, {
      title: strings(screenTitle),
      customImgSize: { width: '100%' },
    });
  };

  return (
    <ScrollView contentContainerStyle={styles.scrollableContent}>
      <PaddingContainer>
        <DinoSpacer size={0.5} />
        <View style={styles.pendingScratchesWrapper}>
          <PendingScratchesCard />
        </View>
        <DinoSpacer border />
        <DinoSpacer />
      </PaddingContainer>

      <View style={styles.scrollableContainer}>
        <View style={styles.buttonOptions}>
          {/* Button section */}
          <DinoText fontWeight="600">
            {strings('anniversaryScratchesScreen.additionalOptions.title')}
          </DinoText>
          <DinoSpacer size={0.5} />
          <DinoButton
            type="outlined"
            buttonText={strings(
              'anniversaryScratchesScreen.additionalOptions.seeMyScratches',
            )}
            onPress={() => {
              goToLoginOrCustomRoute({
                accessToken: props.accessToken,
                route: Routing.scratchesList,
              });
            }}
          />
          <DinoSpacer size={1.5} />
          <DinoText fontWeight="600">
            {strings(
              'anniversaryScratchesScreen.additionalOptions.havingAPhysicalScratch',
            )}
          </DinoText>
          <DinoSpacer size={0.5} />
          <DinoButton
            type="outlined"
            buttonText={strings(
              'anniversaryScratchesScreen.additionalOptions.registerCode',
            )}
            onPress={() => {
              goToLoginOrCustomRoute({
                accessToken: props.accessToken,
                route: Routing.registerCodeForRaffle,
                params: { title: props.titleRegisterManual },
              });
            }}
          />
          <DinoSpacer border />
          <DinoSpacer />
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <LinkWithIcon
            onPress={() =>
              handleOpenCms(
                props.cmsUrl?.howToParticipate,
                'anniversaryScratchesScreen.links.howToParticipate',
              )
            }
            icon={
              <ExclamationSign
                width={Style.PADDING}
                height={Style.PADDING}
                fill={Color.primary}
              />
            }>
            {strings('anniversaryScratchesScreen.links.howToParticipate')}
          </LinkWithIcon>
          <DinoSpacer size={1.5} />
          <LinkWithIcon
            onPress={() =>
              handleOpenCms(
                props.cmsUrl?.raffles,
                'anniversaryScratchesScreen.links.weeklyRaffles',
              )
            }
            icon={
              <Trebol
                width={Style.PADDING}
                height={Style.PADDING}
                fill={Color.primary}
              />
            }>
            {strings('anniversaryScratchesScreen.links.weeklyRaffles')}
          </LinkWithIcon>
          <DinoSpacer size={1.5} />
          <LinkWithIcon
            onPress={() =>
              handleOpenCms(
                props.cmsUrl?.directAwards,
                'anniversaryScratchesScreen.links.directPrizes',
              )
            }
            icon={
              <GiftBox
                width={Style.PADDING}
                height={Style.PADDING}
                fill={Color.primary}
              />
            }>
            {strings('anniversaryScratchesScreen.links.directPrizes')}
          </LinkWithIcon>
          <DinoSpacer size={1.5} />
          <LinkWithIcon
            onPress={() =>
              handleOpenCms(
                props.cmsUrl?.legalBases,
                'anniversaryScratchesScreen.links.legalBases',
              )
            }
            icon={
              <LegalPaper
                width={Style.PADDING}
                height={Style.PADDING}
                fill={Color.primary}
              />
            }>
            {strings('anniversaryScratchesScreen.links.legalBases')}
          </LinkWithIcon>
        </View>
      </View>
    </ScrollView>
  );
}

const mapStateToProps =
  state =>
  ({ RegisterCodeReducer, AppReducer, UserReducer }) => {
    const { success, formCode } = RegisterCodeReducer;
    const {
      anniversary2020: {
        title_register_participation,
        url_cms_raffles,
        url_cms_direct_awards,
        url_cms_participate,
        url_cms_legal,
      },
    } = AppReducer;
    const { accessToken } = UserReducer;
    return {
      success,
      formCode,
      titleRegisterManual: title_register_participation,
      cmsUrl: {
        raffles: url_cms_raffles,
        directAwards: url_cms_direct_awards,
        howToParticipate: url_cms_participate,
        legalBases: url_cms_legal,
      },
      accessToken,
    };
  };

const mapStateToPropsAction = {
  apiGetCms,
  setCmsState,
};

export default connect(
  mapStateToProps,
  mapStateToPropsAction,
)(AnniversaryScratches);

const styles = StyleSheet.create({
  pendingScratchesWrapper: {
    width: '100%',
    alignItems: 'center',
  },
  scrollableContainer: {
    height: '50%',
    width: '100%',
  },
  scrollableContent: {
    flexGrow: 1,
    paddingBottom: 25,
  },
  buttonOptions: {
    width: '100%',
    paddingHorizontal: '5%',
  },
  footer: {
    width: '100%',
    alignItems: 'flex-start',
    paddingHorizontal: '5%',
  },
});
