import React, { Component }  from 'react';
import {
  StyleSheet,
  Text,
  Image,
} from 'react-native';
import { connect } from "react-redux";
import { Menu, MenuOption, MenuTrigger, MenuOptions } from 'react-native-popup-menu';
// Actions
import {setUserLogout} from "../../services/user/UserAction";

// Resources
import { strings } from '../../resources/locales/i18n';
import DialogManager from "../../utils/managers/DialogManager";

class NavBarRightMenu extends Component {

  render() {
    return(
      <Menu onSelect={ (value) => this._onSelect(value) }>
        <MenuTrigger>
          <Image
            style={ styles.image }
            // source={ require('../../resources/icons/ic_more_options.png') }
            resizeMode={ 'contain' }
          />
        </MenuTrigger>
        <MenuOptions optionsContainerStyle={ styles.containerMenuOptions }>
          <MenuOption value={1}>
            <Text style={ styles.textMenuOptions } >{ strings('button.legal') }</Text>
          </MenuOption>
          <MenuOption value={2}>
            <Text style={ styles.textMenuOptions } >{ strings('button.privacy') }</Text>
          </MenuOption>
          <MenuOption value={3}>
            <Text style={ styles.textMenuOptions } >{ strings('button.terms') }</Text>
          </MenuOption>
          <MenuOption value={4}>
            <Text style={ styles.textMenuOptions } >{ strings('button.logout') }</Text>
          </MenuOption>
        </MenuOptions>
      </Menu>
    );
  };

  /** PRIVATE METHODS **/
  _onSelect = (value) => {
    const { onPressLegal, onPressPrivacy, onPressTerms } = this.props;
    switch (value) {
      case 1: // Legal
        onPressLegal();
        break;

      case 2: // Privacy policy
        onPressPrivacy();
        break;

      case 3: // Terms and Conditions
        onPressTerms();
        break;

      case 4: // Logout
        DialogManager.singleAlertTwoButtons(
          strings('logout.title'),
          strings('logout.message'),
          strings('button.cancel'),
          strings('button.accept'),
          () => {},
          () => {
            this.props.setUserLogout();
            // this.props.clearProfile();
          }
        );
        break;
    }
  };
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    marginRight: 5,
    paddingLeft: 10,
  },
  containerMenu: {
    flex: 1,
    width: 200,
    height: 200,
    position: 'absolute',
    right: 0,
    backgroundColor: 'blue'
  },
  containerMenuOptions: {
    marginTop: 30,
    right: 10,
    borderWidth: 0.5,
    borderColor: 'gray'
  },
  image: {
    width: 40,
    height: 40,
    tintColor: '#FFF'
  },
  textMenuOptions: {
    color: 'black',
    fontSize: 16,
    padding: 10
  }
});

const mapStateToPropsAction = {
  // clearProfile,
  setUserLogout
};

export default connect(null, mapStateToPropsAction)(NavBarRightMenu);
