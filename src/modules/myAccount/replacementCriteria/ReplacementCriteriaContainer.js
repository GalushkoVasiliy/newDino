import React, { Component } from 'react';
import {
  StyleSheet,
  Text,
  View
} from 'react-native';
import { connect } from 'react-redux';
import { Button } from '@rneui/themed';

// Actions
import {
  apiGetCustomerExtraInfo,
  apiPutCustomerExtraInfo,
  getArrayPickerReplacementCriteria,
  setUserExtraInfoState
} from '../../../services/userExtraInfo/UserExtraInfoActions';

// Components
import TextInputLayoutPickerItem from '../../../components/TextInputLayoutPickerItem';
// Resources
import { strings } from '../../../resources/locales/i18n';
import { Buttons, Style, Texts } from '../../../resources/styles';
import Color from "../../../resources/values/Color";


class ReplacementCriteriaContainer extends Component {

  componentDidMount() {
    this._apiGetCustomerExtraInfo();
  }

  render() {
    const { containerStyle, criteriaValue, isLoading, productReplaceOptions } = this.props;
    const data = getArrayPickerReplacementCriteria(productReplaceOptions);

    return (
      <View style={ [styles.container, containerStyle] }>
        <TextInputLayoutPickerItem
          data={data}
          idSelect={criteriaValue}
          field={'criteriaValue'}
          selectedColor={Color.gray}
          onChange={this._handleValueChange}
        />

        <View style={styles.containerBottom}>
          <Text style={ [Texts.textNormal, Texts.textColorGray, styles.textInfo] }>
            {strings('replacementCriteria.info')}
          </Text>
          <Button
            title={!isLoading ? strings('title.update') : ''}
            containerViewStyle={Buttons.containerButtonAllWidth}
            buttonStyle={Buttons.buttonWhitePrimaryBorder}
            titleStyle={ [Buttons.buttonTextBold, Texts.textColorPrimary] }
            color={Color.primary}
            loading={isLoading}
            loadingStyle={{
              textAlign: 'center',
              width: '100%',
            }}
            onPress={ () => !isLoading ? this._onPressUpdate() : null }
          />
        </View>
      </View>
    );
  }

  /** PRIVATE METHODS **/
  _apiGetCustomerExtraInfo = () => {
    this.props.apiGetCustomerExtraInfo(this.props);
  };

  _apiPutCustomerExtraInfo = () => {
    const { callBackEnd } = this.props;
    this.props.apiPutCustomerExtraInfo(
      this.props,
      () => {
        if (__DEV__) console.log('_apiPutCustomerExtraInfo - Success');
        if (callBackEnd) callBackEnd();
      }
    );
  };

  _handleValueChange = (prop, value) => {
    this.props.setUserExtraInfoState({ prop, value });
  };

  _onPressUpdate = () => {
    this._apiPutCustomerExtraInfo();
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: Style.PADDING
  },
  containerBottom: {
    flex: 1,
  },
  textInfo: {
    marginTop: Style.PADDING,
    marginBottom: Style.PADDING
  }
});

const mapStateToProps = ({ AppReducer, UserExtraInfoReducer, UserReducer }) => {
  const { productReplaceOptions } = AppReducer;
  const { criteriaValue, isLoading } = UserExtraInfoReducer;
  const { accessToken, storeCode } = UserReducer;
  return {
    productReplaceOptions,
    criteriaValue, isLoading,
    accessToken, storeCode
  };
};

const mapStateToPropsActions = {
  apiGetCustomerExtraInfo,
  apiPutCustomerExtraInfo,
  setUserExtraInfoState
};

export default connect(mapStateToProps, mapStateToPropsActions)(ReplacementCriteriaContainer);