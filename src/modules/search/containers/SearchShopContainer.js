import React, { Component } from 'react';
import {
  StyleSheet,
  View,
} from 'react-native';

// Resources
import {Button, SearchBar, Text} from 'react-native-elements';
import { strings } from '../../../resources/locales/i18n';
import Routing from '../../../Routing';
import DialogManager from '../../../utils/managers/DialogManager';
import Color from '../../../resources/values/Color';
import {Style} from '../../../resources/styles/Style';
import {Texts} from '../../../resources/styles/Texts';
import {Search} from '../../../resources/styles/Forms';
import {Buttons} from '../../../resources/styles';

class SearchShopContainer extends Component {

  render() {
    return (
      <View style={styles.container}>
        {this.renderTitle()}
        <View style={{flexDirection: 'row', height: 60}}>
          {this.renderSearchBar()}
          {this.renderButton()}
        </View>
      </View>
    );
  }

  renderTitle(){
    return (
      <Text style={ [Texts.title, {color: Color.gray}]  }>
        {strings('shop.findAnotherStore')}
      </Text>
    )
  }

  renderSearchBar() {
    const {search, changeSearch, clearSearch, onPress} = this.props;
    return (
        <SearchBar
          noIcon={true}
          containerStyle={styles.containerSearch}
          inputStyle={styles.inputSearch}
          textInputRef='search'
          returnKeyType='search'
          value={search}
          onChangeText={(textInput) => changeSearch(textInput)}
          onSubmitEditing = {onPress}
          placeholder={strings('title.search')}
        />
    );
  }

  renderButton() {
    const {onPress} = this.props;
    return (
      <View style={{flex: 0.6}}>
        <Button
          title={strings('button.continue')}
          containerViewStyle={[Buttons.containerButtonAllWidth]}
          textStyle={[styles.buttonText, Texts.textColorWhite]}
          buttonStyle={[Buttons.buttonPrimary, styles.button]}
          color={Color.white}
          onPress={onPress}
        />
      </View>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: Style.PADDING,
  },
  containerSearch: {
    flex: 1,
    justifyContent:'center',
    alignItems:'flex-start',
    backgroundColor: Color.white,
    borderWidth: 1,
    borderRadius: 5,
    borderTopRightRadius:0,
    borderBottomRightRadius:0,
    borderColor: Color.grey,
    borderTopColor: Color.grey,
    borderBottomColor: Color.grey,
  },
  inputSearch: {
    backgroundColor: Color.white,
    height: '100%',
    width: '100%',
  },
  button:{
    marginTop: 0,
    borderTopLeftRadius: 0,
    borderBottomLeftRadius: 0,
  }
});

export default (SearchShopContainer);