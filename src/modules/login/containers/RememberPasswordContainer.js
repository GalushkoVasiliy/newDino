import React, { Component } from 'react';
import { Image, Keyboard, StyleSheet, Text, View } from 'react-native';
import { connect } from 'react-redux';

// Components
import RememberPasswordForm from '../components/RememberPasswordForm';

// Actions
import {
  apiPostRememberPassword,
  clearDataRemember,
  setRememberPasswordState,
} from '../actions/RememberPasswordActions';

// Resources
import { strings } from '../../../resources/locales/i18n';
import Routing from '../../../Routing';

class RememberPasswordContainer extends Component {
  componentWillUnmount() {
    Keyboard.dismiss();
    // this.props.clearDataRemember();
  }

  render() {
    const { email, error, isLoading, enableRegister } = this.props;
    return (
      <View style={styles.container}>
        <RememberPasswordForm
          email={email}
          error={error}
          isLoading={isLoading}
          onCreateAccount={this._onPressCreateAccount}
          onSubmit={this._handleFormSubmit}
          onValueChange={this._handleValueChange}
          translation={this._handleTranslation()}
          enableRegister={enableRegister}
        />
      </View>
    );
  }

  /** PRIVATE METHODS **/
  _handleFormSubmit = () => {
    Keyboard.dismiss();
    this.props.apiPostRememberPassword(this.props);
  };

  _handleTranslation = () => ({
    placeholder: strings('placeholder.email'),
    button: strings('button.continue'),
    buttonRegister: strings('title.createHDAccount', {
      appName: strings('global.appName'),
    }),
    instructions: strings('rememberPassword.instructions'),
    title: strings('title.rememberPassword'),
  });

  _handleValueChange = (prop, value) => {
    this.props.setRememberPasswordState({ prop, value });
  };

  _onPressCreateAccount = () => {
    Routing.route(Routing.register, { type: 'replace' });
  };
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

const mapStateToProps = ({
  AppReducer,
  RememberPasswordReducer,
  UserReducer,
}) => {
  const { enableRegister } = AppReducer;
  const { email, isLoading, error } = RememberPasswordReducer;
  const { storeCode } = UserReducer;
  return {
    enableRegister,
    email,
    isLoading,
    error,
    storeCode,
  };
};

const mapStateToPropsAction = {
  apiPostRememberPassword,
  clearDataRemember,
  setRememberPasswordState,
};

export default connect(
  mapStateToProps,
  mapStateToPropsAction,
)(RememberPasswordContainer);
