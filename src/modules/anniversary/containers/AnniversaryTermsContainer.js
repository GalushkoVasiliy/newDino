import React, { Component } from 'react';
import {View, StyleSheet, Animated, Keyboard} from 'react-native';
import { connect } from 'react-redux';

// Resources
import AnniversaryTermsFrom from '../components/AnniversaryTermsFrom';
import {strings} from '../../../resources/locales/i18n';
import AnniversaryManager from '../AnniversaryManager';
import UserExtraInfoReducer from '../../../services/userExtraInfo/UserExtraInfoReducer';
import {setUserExtraInfoState} from '../../../services/userExtraInfo/UserExtraInfoActions';
import {apiPostAnniversaryTerns, clearDataFormAnniversary} from '../AnniversaryActions';
import {PagesCms} from '../../cms/CmsType';
import Routing from '../../../Routing';
import {setCmsState} from '../../cms/CmsActions';

class AnniversaryTermsContainer extends Component {

  componentDidMount() {
    this._clearDataFormAnniversary()
  }

  constructor(props) {
    super(props);
    this.state = {
      showNewsletters: !props.newsletters,
    };
  }

  render() {
    return (
      <View style={styles.container}>
        {this.renderAnniversaryTermsFrom()}
      </View>
    );
  }

  renderAnniversaryTermsFrom() {
    const {anniversary2020, dni, phone, idIslandSelect, newsletters, acceptAnniversary2020, error, isLoading} = this.props
    const {showNewsletters} = this.state
    const checkBoxTernsText = AnniversaryManager.getTextTermsPromotion(anniversary2020)
    const islands = AnniversaryManager.getIslands(anniversary2020)

    return (
      <AnniversaryTermsFrom
        titleButton={strings("button.accept")}
        isLoading={isLoading}
        onSubmit={() => { this._onSubmit() }}
        onValueChange={ this._handleValueChange }
        checkBoxTernsText={checkBoxTernsText}
        dniValue={dni}
        phoneValue={phone}
        idIslandSelect={idIslandSelect}
        checkBoxNews={newsletters}
        checkBoxTerms={acceptAnniversary2020}
        islands={islands}
        error={error}
        showNewsletters={showNewsletters}
        onPressLegal={() => this.onPressLegal()}
      />
    )
  }

  /** PRIVATE METHODS **/
  _apiPostAnniversaryTerns(){
    this.props.apiPostAnniversaryTerns(this.props)
  }

  _clearDataFormAnniversary = (prop, value) => {
    this.props.clearDataFormAnniversary();
  };

  _handleValueChange = (prop, value) => {
    this.props.setUserExtraInfoState({ prop, value });
  };

  onPressLegal = () => {
    const {anniversary2020} = this.props
    const pageCms = AnniversaryManager.getUrlPageTermsPromotion(anniversary2020)
    this.props.setCmsState({prop: 'cmsSelect', value: pageCms});
    Routing.route(Routing.cmsFullScreen, { title: strings('label.privacyPolicy') });
  }


  _onSubmit(){
    Keyboard.dismiss();
    this._apiPostAnniversaryTerns()
  }

}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

const mapStateToProps = ({ AppReducer, UserReducer, AnniversaryReducer, UserExtraInfoReducer }) => {
  const { anniversary2020 } = AppReducer;
  const { accessToken } = UserReducer;
  const { dni, phone, idIslandSelect, newsletters, acceptAnniversary2020, isLoading } = UserExtraInfoReducer;
  const { error } = AnniversaryReducer;

  return {
    anniversary2020,
    accessToken,
    dni, phone, idIslandSelect, newsletters, acceptAnniversary2020, isLoading,
    error
  };
};

const mapStateToPropsAction = {
  apiPostAnniversaryTerns,
  clearDataFormAnniversary,
  setCmsState,
  setUserExtraInfoState
};

export default connect(mapStateToProps, mapStateToPropsAction)(AnniversaryTermsContainer);
