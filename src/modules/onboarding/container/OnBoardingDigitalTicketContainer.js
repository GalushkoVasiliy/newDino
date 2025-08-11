import React, { Component } from 'react';
import {connect} from 'react-redux';

// Actions
import {setOnboardingState} from 'modules/onboarding/OnboardingActions';

// Components
import {Screens} from 'modules/onboarding/components/Screens';
import Swiper from 'modules/onboarding/components/Swiper';

// Managers
import OnboardingManager from 'modules/onboarding/managers/OnboardingManager';

// Resources
import {strings} from 'resources/locales/i18n';
import Routing from 'Routing';


class OnBoardingDigitalTicketContainer extends Component {

  render () {
    const { dataDigitalTicketOnboarding, imagesBaseHost, imagesPaths } = this.props;
    const { digital_ticket_onboarding } = imagesPaths;
    const pages = [];

    dataDigitalTicketOnboarding.map((item, index) => {
      pages.push(
        <Screens
          imageBackground={OnboardingManager.getImage(imagesBaseHost, digital_ticket_onboarding, item)}
          icon={OnboardingManager.getIcon(imagesBaseHost, digital_ticket_onboarding, item)}
          title={OnboardingManager.getTitle(item)}
          titleButton={OnboardingManager.getButtonText(item)}
          description={OnboardingManager.getText(item)}
          isTheLast={index === (dataDigitalTicketOnboarding.length - 1)}
          onPressFinish={() => this._onPressFinish()}
          loading={false}
        />
      )
    });

    return (
      <Swiper
        buttonTextdDefault={strings('onBoarding.textButton')}
        children={pages}
        onPressFinish={() => this._onPressFinish()}
      />
    );
  }

  /** PRIVATE METHODS **/
  _handleValueChange = (prop, value) => {
    this.props.setOnboardingState({ prop, value });
  };

  _onPressFinish = () => {
    this._handleValueChange('showOnboarding', false);
    Routing.route(Routing.sustainabilityConsent, {type: 'replace'});
  }
}

const mapStateToProps = ({ AppReducer }) => {
  const { dataDigitalTicketOnboarding, imagesBaseHost, imagesPaths,  } = AppReducer;
  return {
    dataDigitalTicketOnboarding, imagesBaseHost, imagesPaths
  };
};

const mapStateToPropsAction = {
  setOnboardingState
};

export default connect(mapStateToProps, mapStateToPropsAction)(OnBoardingDigitalTicketContainer);
