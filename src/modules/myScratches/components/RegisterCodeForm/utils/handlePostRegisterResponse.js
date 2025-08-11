import { Alert } from 'react-native';
import { AlertsByResponseCode, ResponseCodeType } from './alertsByResponseCode';
import { strings } from '../../../../../resources/locales/i18n';

export const handlePostRegisterResponse = ({
  successResponse,
  errorResponse,
  onSuccessRegister = () => {},
  openRgpdForm = () => {},
}) => {
  if (successResponse) {
    if (successResponse.code === ResponseCodeType.NOT_IN_RGPD) {
      openRgpdForm();
      return;
    }
    if (successResponse.code === ResponseCodeType.SUCCESS) {
      onSuccessRegister();
      Alert.alert(
        successResponse?.message ||
          strings(AlertsByResponseCode[ResponseCodeType.SUCCESS].title),
        null,
        [
          {
            text: strings(AlertsByResponseCode.closeButton.title),
          },
        ],
      );
      return;
    }
  }

  if (errorResponse) {
    Alert.alert(
      errorResponse?.message ||
        strings('registerCodeForRaffle.alerts.register.onRequestFailed.title'),
      '',
      [
        {
          text: strings(AlertsByResponseCode.closeButton.title),
        },
      ],
    );
  }
};
