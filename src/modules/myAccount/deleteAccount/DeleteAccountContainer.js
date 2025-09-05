import React, { Component } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { strings } from '../../../resources/locales/i18n';
import { TitleMyAccount } from '../../../components';
import { Buttons, Style, Texts } from '../../../resources/styles';
import Color from '../../../resources/values/Color';
import { Button } from '@rneui/themed';
import { connect } from 'react-redux';
import {
  apiDelCustomerAccount,
  clearDeleteAccountData,
} from './DeleteAccountActions';
import DialogManager from '../../../utils/managers/DialogManager';
import DeleteAccountManager from './DeleteAccountManager';
import { FAQAccordion } from './components/FAQAccordion';

class DeleteAccountContainer extends Component {
  componentDidMount() {
    this._clearDeleteAccountData();
  }

  render() {
    const { isLoading, removeCustomer } = this.props;

    return (
      <View style={styles.container}>
        <View style={styles.containerInfo}>
          <TitleMyAccount
            containerStyle={{ width: '100%' }}
            title={strings('title.deleteAccount')}
          />

          <Text style={[Texts.textNormal, { marginTop: Style.PADDING_LESS5 }]}>
            {DeleteAccountManager.getMessage(removeCustomer)}
          </Text>
          <FAQAccordion faq={removeCustomer?.questions || []} />
        </View>
        <Button
          title={isLoading ? '' : strings('title.deleteAccount')}
          containerViewStyle={Buttons.containerButtonAllWidth}
          buttonStyle={Buttons.buttonWhiteRedBorder}
          textStyle={[Buttons.buttonText, Texts.textColorRed]}
          color={Color.red}
          loading={isLoading}
          titleStyle={{
            textAlign: 'center',
            width: '100%',
          }}
          loadingStyle={{
            width: '100%',
            textAlign: 'center',
          }}
          onPress={!isLoading ? () => this._apiDelCustomerAccount() : null}
        />
      </View>
    );
  }

  /** PRIVATE METHODE **/
  _apiDelCustomerAccount() {
    const { removeCustomer } = this.props;

    if (DeleteAccountManager.getShowConfirm(removeCustomer)) {
      return DialogManager.singleAlertTwoButtons(
        '',
        DeleteAccountManager.getConfirmText(removeCustomer),
        strings('button.cancel'),
        strings('button.accept'),
        () => {},
        () => {
          this.props.apiDelCustomerAccount();
        },
      );
    }

    return this.props.apiDelCustomerAccount();
  }

  _clearDeleteAccountData() {
    this.props.clearDeleteAccountData();
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: Style.PADDING,
  },
  containerInfo: {
    flex: 1,
  },
});

const mapStateToProps = ({ AppReducer, DeleteAccountReducer }) => {
  const { removeCustomer } = AppReducer;
  const { isLoading } = DeleteAccountReducer;
  return { removeCustomer, isLoading };
};

const mapStateToPropsAction = {
  apiDelCustomerAccount,
  clearDeleteAccountData,
};

export default connect(
  mapStateToProps,
  mapStateToPropsAction,
)(DeleteAccountContainer);
