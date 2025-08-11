import React, { Component } from 'react';
import {Keyboard, StyleSheet, Text, View} from 'react-native';
import {connect} from 'react-redux';

// Actions
import {apiPostWishListShare, setListState} from 'modules/myAccount/lists/ListsActions';

// Components
import ShareListForm from '../components/ShareListForm';

// Resources
import {strings} from 'resources/locales/i18n';
import {Style, Texts} from 'resources/styles';


class ListShareContainer extends Component {

  render() {
    return (
      <View style={styles.container}>
        {this.renderHeader()}
        {this.renderForm()}
      </View>
    );
  }

  renderForm() {
    const { error, isLoadingList, emailToShare } = this.props;
    return (
      <View>
        <Text style={ [Texts.textNormal, Texts.textColorGray] }>
          {strings('lists.putEmailToShare')}
        </Text>
        <ShareListForm
          containerStyle={{ width: '100%'}}
          emailValue={emailToShare}
          error={error}
          isLoading={isLoadingList}
          onSubmit={() => this._handleFormSubmit()}
          onValueChange={this._handleValueChange}
          translation={this._loadFormTranslation()}
        />
      </View>
    );
  }

  renderHeader() {
    return (
      <View style={styles.containerTitle}>
        <Text style={ [Texts.titleBig, Texts.textColorPrimary] }>
          {strings('title.listShare')}
        </Text>
      </View>
    );
  }

  /** PRIVATE METHODS **/
  _apiPostShareWishLists = () => {
    this.props.apiPostWishListShare(this.props);
  };

  _handleFormSubmit = () => {
    Keyboard.dismiss();
    this._apiPostShareWishLists();
  };

  _handleValueChange = (prop, value) => {
    this.props.setListState({ prop, value });
  };

  _loadFormTranslation() {
    return {
      placeholder: strings('placeholder.email'),
      button:      strings('button.shareList')
    };
  };
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: Style.PADDING
  },
  containerFlatList: {
    paddingBottom: Style.PADDING
  },
  containerTitle: {
    marginBottom: Style.PADDING
  }
});

const mapStateToProps = ({ ListsReducer, UserReducer }) => {
  const { emailToShare, error, isLoadingList, listSelected } = ListsReducer;
  const { accessToken, storeCode } = UserReducer;
  return {
    emailToShare, error, isLoadingList, listSelected,
    accessToken, storeCode
  };
};

const mapStateToPropsActions = {
  apiPostWishListShare,
  setListState
};

export default connect(mapStateToProps, mapStateToPropsActions)(ListShareContainer);