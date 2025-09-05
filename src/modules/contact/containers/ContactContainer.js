import React, { Component } from 'react';
import {Image, Keyboard, Linking, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {connect} from 'react-redux';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import Config from 'react-native-config';

// Actions
import {setCmsState} from 'modules/cms/CmsActions';
import {
  apiPostCustomerContact,
  clearDataContact,
  getArrayInputPicker,
  setContactState
} from 'modules/contact/ContactActions'

// Components
import ContactForm from "modules/contact/components/ContactForm";

// Resources
import {getAsset} from 'resources/assets/assets';
import {strings} from 'resources/locales/i18n';
import {Style, Texts} from 'resources/styles';
import {PagesCms} from 'modules/cms/CmsType';
import Color from 'resources/values/Color';
import Routing from 'Routing';
import {LinkLegalBySeparator} from '../../../components';
import {LinkLegalSeparator} from '../../../services/app/AppTypes';
import ContactManager from '../ContactManager';


class ContactContainer extends Component {

  state = {
    assets: getAsset()
  };

  componentDidMount() {
    this.props.clearDataContact();
  }

  render() {
    return(
      <KeyboardAwareScrollView
        style={styles.container}
        extraScrollHeight={ Style.PADDING }
        keyboardShouldPersistTaps={'handled'}
      >
        {this.renderHeaderForm()}
        {this.renderForm()}
      </KeyboardAwareScrollView>
    );
  }

  renderForm() {
    const {
      accessToken, checkBoxTerms, contactLegalText, message, email, name, option, option2,
      phone, surname, error, isLoading, contactInfo
    } = this.props;
    const optionData = ContactManager.getIncidenceOptions(contactInfo);
    const optionData2 = ContactManager.getReasonOptions(contactInfo);
    const legalLink = ContactManager.getLegalLink(contactInfo);
    const legalText = ContactManager.getLegalText(contactInfo);

    return (
      <ContactForm
        containerStyle={styles.containerForm}
        contactLegalText={legalText}
        nameValue={name}
        surnameValue={surname}
        emailValue={email}
        phoneValue={phone}
        messageValue={message}
        optionValue={option}
        optionValue2={option2}
        optionData={optionData}
        optionData2={optionData2}
        checkBoxTerms={checkBoxTerms}
        error={error}
        isLoading={isLoading}
        isUserLogged={accessToken && accessToken.length > 0}
        onPressLegal1={() => this._onPressLegal2(legalLink)}
        onPressLegal2={() => {}}
        onSubmit={this._handleFormSubmit}
        onValueChange={this._handleValueChange}
      />
    )
  }

  renderHeaderForm() {
    const { contactInfo } = this.props;

    return(
      <View style={styles.containerFormHeader}>
        <LinkLegalBySeparator
          textStyle={[Texts.textNormal, Texts.textColorGray, Texts.alignLeft]}
          legalText={ContactManager.getInfoText1(contactInfo)}
          separatorStart={LinkLegalSeparator.START}
          separatorEnd={LinkLegalSeparator.END}
          onPressLink={() => this._onPressLegal(ContactManager.getInfoLink(contactInfo))}
        />

        <Text style={[Texts.textNormal, Texts.textColorGray, Texts.alignLeft]}>
          {ContactManager.getInfoText2(contactInfo)}
        </Text>

        {/* Phone */}
        <TouchableOpacity
          style={styles.containerCustomerSupport}
          onPress={ () => this._onPressCall() }
        >
          <Image
            style={styles.imageCall}
            source={this.state.assets['earphones-alt']}
            resizeMode={'contain'}
          />
          <View style={styles.containerCall}>
            <Text style={ [Texts.textNormal, Texts.textColorPrimary] }>
              {strings('contact.customerService')}<Text style={{ fontWeight: '800' }}>{` ${ContactManager.getTelephone(contactInfo)}`}</Text>
            </Text>
          </View>
        </TouchableOpacity>
        {/* Timetable */}
        <Text style={ [Texts.textNormal, Texts.textColorPrimary, Texts.alignLeft, styles.timeTable] }>
          {ContactManager.getSchedule(contactInfo)}
        </Text>
        <Text style={ [Texts.instructions, Texts.alignLeft ] }>
          {strings('contact.descriptionForm')}
        </Text>

      </View>
    )
  };

  /** PRIVATE METHODS **/
  _apiPostContact = () => {
    this.props.apiPostCustomerContact(this.props);
  };

  _handleFormSubmit = async() => {
    Keyboard.dismiss();
    this._apiPostContact();
  };

  _handleValueChange = (prop, value) => {
    this.props.setContactState({ prop, value });
  };

  _onPressCall = () => {
    Linking.openURL('tel:' + Config.PHONE).catch( error => console.error('An error occurred', error) )
  };

  _onPressLegal = (legalLink) => {
    this.props.setCmsState({prop: 'cmsSelect', value: legalLink});
    Routing.route(Routing.cmsFullScreen, { title: strings('contact.frequentQuestions') });
  }

  _onPressLegal2 = (legalLink) => {
    this.props.setCmsState({prop: 'cmsSelect', value: legalLink});
    Routing.route(Routing.cmsFullScreen, { title: strings('label.privacyPolicy') });
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Color.white
  },
  containerCustomerSupport: {
    flexDirection: 'row',
    marginTop: Style.PADDING3,
    marginBottom: Style.PADDING3,
  },
  containerCall: {
    flex: 0.95,
    paddingLeft: Style.PADDING_LESS5
  },
  containerFormHeader: {
    flex: 1,
    paddingTop: Style.PADDING,
    paddingLeft: Style.PADDING,
    paddingRight: Style.PADDING,
  },
  containerForm: {
    paddingLeft: Style.PADDING,
    paddingRight: Style.PADDING,
  },
  imageCall: {
    flex: 0.05,
    width: '100%',
    height: '100%',
    tintColor: Color.primary
  },
  timeTable: {
    marginBottom: Style.PADDING3
  }
});

const mapStateToProps = ({ AppReducer, ContactReducer, UserReducer }) => {
  const { contactLegalText, contactInfo } = AppReducer;
  const { checkBoxTerms, email, message, name, option, option2, phone, surname, error, isLoading } = ContactReducer;
  const { accessToken, storeCode } = UserReducer;
  return {
    contactLegalText, contactInfo,
    checkBoxTerms, email, message, name, option, option2, phone, surname, error, isLoading,
    accessToken, storeCode
  };
};

const mapStateToPropsAction = {
  apiPostCustomerContact,
  clearDataContact,
  setContactState,
  setCmsState
};

export default connect(mapStateToProps, mapStateToPropsAction)(ContactContainer);
