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
import moment from 'moment';


class OnBoardingCouponsContainer extends Component {

  render() {
    const { homaiOnboarding, imagesBaseHost, imagesPaths } = this.props;
    const { homai_onboarding } = imagesPaths;
    const pages = [];


    homaiOnboarding.map((item, index) => {
      pages.push(
        <Screens
          imageBackground={OnboardingManager.getImage(imagesBaseHost, homai_onboarding, item)}
          icon={OnboardingManager.getIcon(imagesBaseHost, homai_onboarding, item)}
          title={OnboardingManager.getTitle(item)}
          titleButton={OnboardingManager.getButtonText(item)}
          description={OnboardingManager.getText(item)}
          isTheLast={index === (homaiOnboarding.length - 1)}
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
    this._handleValueChange('showOnboardingCoupons', false);
    const timeToday = moment().format("DD-MM-YYYY");
    this.props.setOnboardingState({prop: "lastTimeCoupons", value: timeToday });
    Routing.pop();
    Routing.route(Routing.myAccountCoupons);
  }
}

const mapStateToProps = ({ AppReducer }) => {
  const { homaiOnboarding, imagesBaseHost, imagesPaths } = AppReducer;
  return {
    homaiOnboarding, imagesBaseHost, imagesPaths
  };
};

const mapStateToPropsAction = {
  setOnboardingState
};

export default connect(mapStateToProps, mapStateToPropsAction)(OnBoardingCouponsContainer);
