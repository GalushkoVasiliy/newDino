import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { Animated, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Button } from '@rneui/themed';
import { verticalScale } from 'react-native-size-matters';
import { connect } from 'react-redux';

// Actions
import { setCmsState } from 'modules/cms/CmsActions';
import { setUserExtraInfoState, apiPutCustomerExtraInfo } from 'services/userExtraInfo/UserExtraInfoActions';

// Components
import { LinkLegalBySeparator } from 'components';

// Managers
import {
  getRGPDAnalysisText,
  getRGPDAnalysisTitle,
  getRGPDAnalysisUrl,
  getRGPDLocationText,
  getRGPDLocationTitle,
  getRGPDLocationUrl,
  getRGPDWifiText,
  getRGPDWifiTitle,
  getRGPDWifiUrl,
} from 'services/app/manager/AppManager';

// Resources
import { strings } from 'resources/locales/i18n';
import { Buttons, Style, Texts } from 'resources/styles';
import Color from 'resources/values/Color';
import Routing from 'Routing';

// Types
import { LightBoxRGPD } from 'modules/lightBox/LightBoxTypes';
import { LinkLegalSeparator } from 'services/app/AppTypes';
import {
  getRGPDAcceptPoliticsTitle,
  getRGPDEmployeeText,
  getRGPDEmployeeTitle,
  getRGPDEmployeeUrl,
} from '../../services/app/manager/AppManager';
import { CheckBoxItem } from '../../components';

const TRANSITION = 300;

const LightBoxRGPDContainer = (props) => {
  const [checkBox, setCheckBox] = useState(false);
  const [opacity] = useState(new Animated.Value(0));
  const [textRGPD, setTextRGPD] = useState('');
  const [titleRGPD, setTitleRGPD] = useState('');
  const [urlRGPD, setUrlRGPD] = useState('');
  const [showCancelButton, setShowCancelButton] = useState(false);
  const [isInitialized, setIsInitialized] = useState(false); // Флаг для предотвращения повторной инициализации

  const renderContent = useCallback(() => {
    return (
      <View style={styles.containerInfo}>
        <ScrollView showsVerticalScrollIndicator={false}>
          <Text
            style={[
              Texts.subTitle,
              Texts.alignCenter,
              Texts.textColorPrimary,
              { marginBottom: 0 },
            ]}
            numberOfLines={3}>
            {titleRGPD}
          </Text>
          {/* Checkbox */}
          <View style={styles.containerInfoContent}>
            <CheckBoxItem
              containerStyle={styles.containerInfoCheckBox}
              text={''}
              field={'checkBox'}
              checkedIcon={'square'}
              uncheckedIcon={'square-o'}
              checkedColor={Color.primary}
              uncheckedColor={Color.primary}
              value={checkBox}
              textComponent={
                <View style={{ flex: 1 }}>
                  <LinkLegalBySeparator
                    textLinkStyle={styles.linkText}
                    textStyle={[Texts.textNormal, styles.textLegal]}
                    legalText={textRGPD}
                    separatorStart={LinkLegalSeparator.START}
                    separatorEnd={LinkLegalSeparator.END}
                    onPressLink={() => onPressLegal(urlRGPD)}
                  />
                </View>
              }
              onPress={handleValueChange}
            />
          </View>
        </ScrollView>

        {/* Buttons */}
        <View style={styles.containerInfoContentButtons}>
          {showCancelButton ? (
            <Button
              title={strings('button.rejection')}
              containerViewStyle={styles.containerButtonLeft}
              buttonStyle={[Buttons.buttonWhitePrimaryBorder, styles.button]}
              titleStyle={[Buttons.buttonText, Texts.textColorPrimary]}
              onPress={onPressCancel}
            />
          ) : (
            <View />
          )}

          <Button
            title={strings('button.accept')}
            containerViewStyle={[
              styles.containerButtonRight,
              { marginLeft: showCancelButton ? Style.PADDING_LESS8 : 0 },
            ]}
            buttonStyle={[Buttons.buttonPrimary, styles.button]}
            textStyle={[Buttons.buttonText, Texts.textColorWhite]}
            disabled={!checkBox || checkBox === false}
            onPress={onPressAccept}
          />
        </View>
      </View>
    );
  }, [checkBox, textRGPD, titleRGPD, urlRGPD, showCancelButton, onPressLegal, handleValueChange, onPressCancel, onPressAccept]);
  // Эквивалент componentDidMount - запускается только один раз
  useEffect(() => {
    console.log('=== LIGHTBOX RGPD INITIALIZATION ===');
    console.log('isInitialized:', isInitialized);
    console.log('props:', props);
    
    updateCheckBoxValue();
    animationStart();
    setIsInitialized(true);
  }, []); // Выполняется только при монтировании 
  // Рендер содержимого - мемоизированная функция
 

  /** АНИМАЦИОННЫЕ МЕТОДЫ **/
  const animationEnd = useCallback(() => {
    Animated.timing(opacity, {
      duration: TRANSITION,
      toValue: 0,
      useNativeDriver: true,
    }).start(finished => {
      finished && close();
    });
  }, [opacity, close]);

  const animationEndAndCancel = useCallback(() => {
    Animated.timing(opacity, {
      duration: TRANSITION,
      toValue: 0,
      useNativeDriver: true,
    }).start(finished => {
      finished && closeAndCancel();
    });
  }, [opacity, closeAndCancel]);

  const animationEndAndSuccess = useCallback(() => {
    Animated.timing(opacity, {
      duration: TRANSITION,
      toValue: 0,
      useNativeDriver: true,
    }).start(finished => {
      finished && closeAndAccept();
    });
  }, [opacity, closeAndAccept]);

  const animationStart = useCallback(() => {
    Animated.timing(opacity, {
      duration: TRANSITION,
      toValue: 1,
      useNativeDriver: true,
    }).start();
  }, [opacity]);

  const close = useCallback(() => {
    Routing.pop();
  }, []);

  const closeAndAccept = useCallback(() => {
    const { callbackSuccess, callbackCancel } = props;
    const { typeRGPD } = props?.route?.params || {};

    console.log('=== CLOSE AND ACCEPT ===');
    console.log('typeRGPD:', typeRGPD);
    console.log('callbackSuccess:', callbackSuccess);
    console.log('callbackSuccess type:', typeof callbackSuccess);

    // Закрываем модальное окно
    Routing.pop();

    if (Routing.currentScene() === Routing.lightBoxRGPD) {
      Routing.pop();
      Routing.pop();
    }

    // Диспатчим Redux экшены напрямую вместо использования callback
    console.log('Dispatching Redux actions directly...');
    
    switch (typeRGPD) {
      case LightBoxRGPD.ACCEPT_POLITICS:
        console.log('Updating acceptPolitics to true');
        props.setUserExtraInfoState({ prop: 'acceptPolitics', value: true });
        props.apiPutCustomerExtraInfo({ acceptPolitics: true, hideAlert: true });
        break;
      case LightBoxRGPD.ANALYSIS:
        console.log('Updating acceptAnalysis to true');
        props.setUserExtraInfoState({ prop: 'acceptAnalysis', value: true });
        props.apiPutCustomerExtraInfo({ acceptAnalysis: true, hideAlert: true });
        break;
      case LightBoxRGPD.LOCATION:
        console.log('Updating acceptLocation to true');
        props.setUserExtraInfoState({ prop: 'acceptLocation', value: true });
        props.apiPutCustomerExtraInfo({ acceptLocation: true, hideAlert: true });
        break;
      case LightBoxRGPD.WIFI:
        console.log('Updating acceptWifi to true');
        props.setUserExtraInfoState({ prop: 'acceptWifi', value: true });
        props.apiPutCustomerExtraInfo({ acceptWifi: true, hideAlert: true });
        break;
      case LightBoxRGPD.EMPLOYEE:
        console.log('Employee RGPD accepted - no server update needed');
        break;
      default:
        console.log('Unknown RGPD type, updating acceptPolitics to true');
        props.setUserExtraInfoState({ prop: 'acceptPolitics', value: true });
        props.apiPutCustomerExtraInfo({ acceptPolitics: true, hideAlert: true });
        break;
    }

    // Если callback все еще существует, вызываем его для совместимости
    if (callbackSuccess) {
      console.log('Calling callbackSuccess for compatibility...');
      callbackSuccess();
    } else {
      console.log('callbackSuccess is undefined - using direct Redux dispatch instead');
    }
  }, [props]);

  const closeAndCancel = useCallback(() => {
    const { callbackCancel } = props;

    Routing.pop();

    if (callbackCancel) {
      callbackCancel(); 
    }
  }, [props]);

  const handleValueChange = useCallback(() => {
    setCheckBox(!checkBox);
  }, [checkBox]);

  const onPressAccept = useCallback(() => {
    if (!checkBox || checkBox === false) {
      return;
    }

    animationEndAndSuccess();
  }, [checkBox, animationEndAndSuccess]);

  const onPressCancel = useCallback(() => {
    animationEndAndCancel();
  }, [animationEndAndCancel]);
      
  const onPressLegal = useCallback((legalLink) => {
    props.setCmsState({ prop: 'cmsSelect', value: legalLink });
    Routing.pop();
    Routing.route(Routing.cmsFullScreen, {
      title: strings('label.privacyPolicy'),
      onBack: () => onBackLegal(),
    });
  }, [props]);

  const onBackLegal = useCallback(() => {
    const { typeRGPD, callbackSuccess, callbackCancel } = props;

    Routing.pop();
    Routing.route(Routing.lightBoxRGPD, {
      typeRGPD: typeRGPD,
      callbackCancel: callbackCancel,
      callbackSuccess: callbackSuccess,
    });
  }, [props]);

  const updateCheckBoxValue = () => {
    // Получаем актуальные данные из props на момент вызова
    const { rgpdInfo, registerLegalUrl, acceptPolitics, acceptAnalysis, acceptLocation, acceptWifi } = props;
    const { typeRGPD } = props?.route?.params || {};

    console.log('=== UPDATE CHECKBOX VALUE ===');
    console.log('typeRGPD:', typeRGPD);
    console.log('acceptPolitics:', acceptPolitics);
    console.log('acceptAnalysis:', acceptAnalysis);
    console.log('acceptLocation:', acceptLocation);
    console.log('acceptWifi:', acceptWifi);

    // Добавляем значение по умолчанию для typeRGPD
    const currentTypeRGPD = typeRGPD || LightBoxRGPD.ACCEPT_POLITICS;
    
    // Проверяем, принял ли пользователь уже эту политику
    let isAlreadyAccepted = false;
    switch (currentTypeRGPD) {
      case LightBoxRGPD.ANALYSIS:
        isAlreadyAccepted = acceptAnalysis;
        break;
      case LightBoxRGPD.LOCATION:
        isAlreadyAccepted = acceptLocation;
        break;
      case LightBoxRGPD.WIFI:
        isAlreadyAccepted = acceptWifi;
        break;
      case LightBoxRGPD.EMPLOYEE:
        // Для сотрудников всегда показываем
        isAlreadyAccepted = false;
        break;
      case LightBoxRGPD.ACCEPT_POLITICS:
      default:
        isAlreadyAccepted = acceptPolitics;
        break;
    }

    console.log('currentTypeRGPD:', currentTypeRGPD);
    console.log('isAlreadyAccepted:', isAlreadyAccepted);

    // Если пользователь уже принял политику, закрываем попап
    if (isAlreadyAccepted) {
      console.log('User already accepted this RGPD policy, closing popup');
      close();
      return;
    }
    
    console.log('Setting up RGPD popup content for type:', currentTypeRGPD);
    
    switch (currentTypeRGPD) {
      case LightBoxRGPD.ANALYSIS:
        setCheckBox(false); // Стартовый статус false - пользователь должен явно согласиться
        setTextRGPD(getRGPDAnalysisText(rgpdInfo));
        setTitleRGPD(getRGPDAnalysisTitle(rgpdInfo));
        setUrlRGPD(getRGPDAnalysisUrl(rgpdInfo));
        setShowCancelButton(true);
        break;
      case LightBoxRGPD.LOCATION:
        setCheckBox(false); // Стартовый статус false - пользователь должен явно согласиться
        setTextRGPD(getRGPDLocationText(rgpdInfo));
        setTitleRGPD(getRGPDLocationTitle(rgpdInfo));
        setUrlRGPD(getRGPDLocationUrl(rgpdInfo));
        setShowCancelButton(true);
        break;
      case LightBoxRGPD.WIFI:
        setCheckBox(false); // Стартовый статус false - пользователь должен явно согласиться
        setTextRGPD(getRGPDWifiText(rgpdInfo));
        setTitleRGPD(getRGPDWifiTitle(rgpdInfo));
        setUrlRGPD(getRGPDWifiUrl(rgpdInfo));
        setShowCancelButton(true);
        break;
      case LightBoxRGPD.EMPLOYEE:
        setCheckBox(false); // Стартовый статус false - пользователь должен явно согласиться
        setTextRGPD(getRGPDEmployeeText(rgpdInfo));
        setTitleRGPD(getRGPDEmployeeTitle(rgpdInfo));
        setUrlRGPD(getRGPDEmployeeUrl(rgpdInfo));
        setShowCancelButton(false);
        break;
      case LightBoxRGPD.ACCEPT_POLITICS:
      default:
        setCheckBox(false); // Стартовый статус false - пользователь должен явно согласиться
        setTextRGPD(strings('consentModal.privacyText'));
        setTitleRGPD(getRGPDAcceptPoliticsTitle(rgpdInfo));
        setUrlRGPD(registerLegalUrl);
        setShowCancelButton(false);
        break;
    }
  };

  return (
    <Animated.View
      style={[styles.container, { opacity: opacity }]}>
      <View style={styles.containerContent}>{renderContent()}</View>
    </Animated.View>
  );

}

const heightButton = verticalScale(35);
const heightHeader = verticalScale(30);
const height = Style.DEVICE_HEIGHT / 2.0;
const width = Style.DEVICE_WIDTH / 1.2;
const buttonCloseSize = verticalScale(25);
const iconSize = verticalScale(12);
const radius = 10;
const styles = StyleSheet.create({
  button: {
    height: heightButton,
    marginTop: 0,
    padding: Style.PADDING_LESS5,
  },
  container: {
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(00,00,00,0.6)',
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    justifyContent: 'center',
    alignItems: 'center',
  },
  containerButtonLeft: {
    flex: 1,
    marginRight: Style.PADDING_LESS8,
    marginLeft: 0,
  },
  containerButtonRight: {
    flex: 1,
    marginLeft: Style.PADDING_LESS8,
    marginRight: 0,
  },
  containerCloseButton: {
    height: buttonCloseSize,
    width: buttonCloseSize,
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: Color.white,
    borderRadius: 99,
    padding: 1,
  },
  containerContent: {
    width: width,
    height: height,
    backgroundColor: Color.white,
    alignItems: 'center',
    borderRadius: radius,
    padding: Style.PADDING_LESS8,
  },
  containerError: {
    width: '100%',
    justifyContent: 'center',
    borderRadius: 5,
    backgroundColor: Color.redError,
    padding: Style.PADDING_LESS3,
  },
  containerHeader: {
    width: '100%',
    height: heightHeader,
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  containerInfo: {
    flex: 1,
    justifyContent: 'center',
    padding: Style.PADDING,
  },
  containerInfoCheckBox: {
    flex: 1,
    marginTop: 0,
  },
  containerInfoContent: {
    flex: 1,
    flexDirection: 'row',
    paddingTop: Style.PADDING1,
  },
  containerInfoContentButtons: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: Style.PADDING1,
  },
  imageIcon: {
    height: iconSize,
    width: iconSize,
    tintColor: Color.white,
  },
  textLegal: {
    marginBottom: 0,
    marginTop: 0,
  },
  textCheckBox: {
    width: '100%',
  },
  linkText: {
    color: Color.primary,
    textDecorationLine: 'underline',
  },
});

const mapStateToProps = ({ AppReducer, UserExtraInfoReducer, UserReducer }) => {
  const { rgpdInfo, registerLegalText, registerLegalUrl } = AppReducer;
  const { acceptPolitics, acceptAnalysis, acceptLocation, acceptWifi } =
    UserExtraInfoReducer;
  const { accessToken } = UserReducer;
  return {
    rgpdInfo,
    registerLegalText,
    registerLegalUrl,
    acceptPolitics,
    acceptAnalysis,
    acceptLocation,
    acceptWifi,
    accessToken,
  };
};

const mapStateToPropsAction = {
  setCmsState,
  setUserExtraInfoState,
  apiPutCustomerExtraInfo,
};

export default connect(
  mapStateToProps,
  mapStateToPropsAction,
)(LightBoxRGPDContainer);
