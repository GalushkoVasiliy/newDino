import React, { Component } from 'react';
import {Keyboard, ScrollView, StyleSheet, Text, View} from 'react-native';
import {connect} from 'react-redux';

// Actions
import {checkUserLoggedSponsored, setSponsoredState} from 'modules/sponsor/SponsoredActions';
import {setCmsState} from 'modules/cms/CmsActions';

// Components
import SponsoredForm from 'modules/sponsor/components/SponsoredForm';

// Resources
import {strings} from 'resources/locales/i18n';
import {Style, Texts} from 'resources/styles';
import {PagesCms} from 'modules/cms/CmsType';
import Routing from 'Routing';


class SponsoredContainer extends Component {
  render(){
    return(
      <ScrollView style={styles.container}>
        {this.renderHeader()}
        {this.renderForm()}
      </ScrollView>
    )
  };

  renderHeader(){
    const {sponsorshipFormText} = this.props;
    return(
      <View style={[styles.containerForm, {marginTop: Style.PADDING}]}>
        <Text style={[Texts.title, Texts.textColorPrimary]}>{strings('sponsored.sponsorAFriend')}</Text>
        <Text style={[Texts.textNormal, Texts.textColorPrimaryText, Texts.alignJustify]}>{sponsorshipFormText}</Text>
        <Text style={[Texts.subTitle, Texts.textColorSecond, {marginTop: Style.PADDING_LESS5, marginBottom: 0}]}>{strings('sponsored.whoDoYouWantToSponsor')}</Text>
      </View>
    )
  }

  renderForm() {
    const { checkBoxTerms, contactLegalText, message, email, name, option, phone, surname, error, isLoading } = this.props;

    return (
      <SponsoredForm
        containerStyle={styles.containerForm}
        contactLegalText={contactLegalText}
        nameValue={name}
        emailValue={email}
        messageValue={message}
        optionValue={option}
        checkBoxTerms={checkBoxTerms}
        error={error}
        isLoading={isLoading}
        onPressLegal1={() => {this.onPressLegal()}}
        onPressLegal2={() => {}}
        onSubmit={this._handleFormSubmit}
        onValueChange={this._handleValueChange}
      />
    )
  }

  /** PRIVATE METHODS **/
  _checkUserLoggedSponsored (){
    this.props.checkUserLoggedSponsored(this.props);
  };

  _handleFormSubmit = () => {
    Keyboard.dismiss();
    this._checkUserLoggedSponsored();
  };

  _handleValueChange = (prop, value) => {
    this.props.setSponsoredState({ prop, value });
  };

  onPressLegal = () => {
    this.props.setCmsState({prop: 'cmsSelect', value: PagesCms.PRIVACYPOLICY});
    Routing.route(Routing.cmsFullScreen, { title: strings('label.privacyPolicy') });
  };
}

const styles = StyleSheet.create({
  container: {
    flex: 1
  },
  containerForm: {
    paddingLeft: Style.PADDING,
    paddingRight: Style.PADDING,
  },
});

const mapStateToProps = ({ AppReducer, SponsoredReducer, UserReducer }) => {
  const { sponsorshipFormText } = AppReducer;
  const { checkBoxTerms, email, error, name, message, isLoading } = SponsoredReducer;
  const { accessToken, storeCode } = UserReducer;
  return {
    sponsorshipFormText,
    checkBoxTerms, email, error, name, message, isLoading,
    accessToken, storeCode
  };
};

const mapStateToPropsAction = {
  checkUserLoggedSponsored,
  setCmsState,
  setSponsoredState
};

export default connect(mapStateToProps, mapStateToPropsAction)(SponsoredContainer);