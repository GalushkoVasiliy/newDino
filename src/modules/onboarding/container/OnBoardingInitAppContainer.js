import React, { Component } from 'react';
import { View, Dimensions } from 'react-native';
import {connect} from 'react-redux';

// Actions
import {setOnboardingState} from 'modules/onboarding/OnboardingActions';

// Components
import {Screens} from 'modules/onboarding/components/Screens';
import Swiper from 'modules/onboarding/components/Swiper';

// Actions
import {setDataApp} from 'services/app/AppActions';

// Managers
import OnboardingManager from 'modules/onboarding/managers/OnboardingManager';

// Resources
import {strings} from 'resources/locales/i18n';
import Routing from 'Routing';

// import Carousel, {
//   ICarouselInstance,
//   Pagination,
// } from "react-native-reanimated-carousel";
// // import { useSharedValue } from "react-native-reanimated";

// const data = [...new Array(6).keys()];
// const width = Dimensions.get("window").width;

// const OnBoardingInitAppContainerComponent = (props) => {

//   const { dataInitAppOnboarding, imagesBaseHost, imagesPaths } = props;

//   console.log('=== OnBoardingInitAppContainer DEBUG ===');
//   console.log('dataInitAppOnboarding:', dataInitAppOnboarding);
//   console.log('imagesBaseHost:', imagesBaseHost);
//   console.log('imagesPaths:', imagesPaths);
//   console.log('imagesPaths.onboarding:', imagesPaths ? imagesPaths.onboarding : 'undefined');

//   const carouselRef = useRef<ICarouselInstance>(null);
//   // const progress = useSharedValue<number>(0);

//   /** PRIVATE METHODS **/
//   _handleValueChange = (prop, value) => {
//     props.setDataApp({ prop, value });
//   };

//   _onPressFinish = async () => {
//     console.log('=== _onPressFinish DEBUG ===');
//     console.log('Button pressed! Calling _onPressFinish...');
//     console.log('this.props.onPress:', props.onPress);
    
//     try {
//       console.log('Setting showInitialOnboarding to false...');
//       await this._handleValueChange('showInitialOnboarding', false);
//       console.log('showInitialOnboarding set to false successfully');
      
//       console.log('Calling this.props.onPress...');
//       await props.onPress();
//       console.log('this.props.onPress completed successfully');
//     } catch (error) {
//       console.error('Error in _onPressFinish:', error);
//     }
//   }

//   // const onPressPagination = (index) => {
//   //   carouselRef.current?.scrollTo({
//   //     /**
//   //      * Calculate the difference between the current index and the target index
//   //      * to ensure that the carousel scrolls to the nearest index
//   //      */
//   //     count: index - progress.value,
//   //     animated: true,
//   //   });
//   // };

//   return (
//     <>
//       <Carousel
//         ref={carouselRef}
//         width={width}
//         height={width / 2}
//         data={[]}
//         // onProgressChange={progress}
//         renderItem={({ index }) => (
//           <View
//             style={{
//               flex: 1,
//               borderWidth: 1,
//               justifyContent: "center",
//             }}
//           >
//             <Text style={{ textAlign: "center", fontSize: 30 }}>{index}</Text>
//           </View>
//         )}
//       />

//       {/* <Pagination.Basic
//           progress={progress}
//           data={data}
//           dotStyle={{ backgroundColor: "rgba(0,0,0,0.2)", borderRadius: 50 }}
//           containerStyle={{ gap: 5, marginTop: 10 }}
//           onPress={onPressPagination}
//       /> */}
//     </>
//   )
// }


class OnBoardingInitAppContainer extends Component {

  render () {
    const { dataInitAppOnboarding, imagesBaseHost, imagesPaths } = this.props;
    
    console.log('=== OnBoardingInitAppContainer DEBUG ===');
    console.log('dataInitAppOnboarding:', dataInitAppOnboarding);
    console.log('imagesBaseHost:', imagesBaseHost);
    console.log('imagesPaths:', imagesPaths);
    console.log('imagesPaths.onboarding:', imagesPaths ? imagesPaths.onboarding : 'undefined');
    
    // Add safety checks
    if (!dataInitAppOnboarding || !Array.isArray(dataInitAppOnboarding) || dataInitAppOnboarding.length === 0) {
      console.warn('OnBoardingInitAppContainer: dataInitAppOnboarding is not available');
      return null;
    }
    
    if (!imagesPaths || !imagesPaths.onboarding) {
      console.warn('OnBoardingInitAppContainer: imagesPaths.onboarding is not available');
      return null;
    }
    
    const { onboarding } = imagesPaths;
    const pages = [];

    dataInitAppOnboarding.map((item, index) => {
      pages.push(
        <Screens
          key={`onboarding-screen-${index}`}
          imageBackground={OnboardingManager.getImage(imagesBaseHost, onboarding, item)}
          icon={OnboardingManager.getIcon(imagesBaseHost, onboarding, item)}
          title={OnboardingManager.getTitle(item)}
          titleButton={OnboardingManager.getButtonText(item)}
          description={OnboardingManager.getText(item)}
          isTheLast={index === (dataInitAppOnboarding.length - 1)}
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
    this.props.setDataApp({ prop, value });
  };

  _onPressFinish = async() => {
    console.log('=== _onPressFinish DEBUG ===');
    console.log('Button pressed! Calling _onPressFinish...');
    console.log('this.props.onPress:', this.props.onPress);
    
    try {
      console.log('Setting showInitialOnboarding to false...');
      await this._handleValueChange('showInitialOnboarding', false);
      console.log('showInitialOnboarding set to false successfully');
      
      console.log('Calling this.props.onPress...');
      await this.props.onPress();
      console.log('this.props.onPress completed successfully');
    } catch (error) {
      console.error('Error in _onPressFinish:', error);
    }
  }
}

const mapStateToProps = ({ AppReducer }) => {
  const { dataInitAppOnboarding, imagesBaseHost, imagesPaths,  } = AppReducer;
  return {
    dataInitAppOnboarding, imagesBaseHost, imagesPaths
  };
};

const mapStateToPropsAction = {
  setDataApp
};

export default connect(mapStateToProps, mapStateToPropsAction)(OnBoardingInitAppContainer);
