import React, {Component} from 'react';
import {Image, ScrollView, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {Button} from 'react-native-elements';
import {connect} from 'react-redux';

// Actions
import {apiGetDinoBPCards} from '../DinoBPActions';

// Components
import {Loading} from 'components';

// Containers
import DinoBPCardContainer from './DinoBPCardContainer';

// Resources
import {strings} from 'resources/locales/i18n';
import {Buttons, Style, Texts} from 'resources/styles';
import Color from 'resources/values/Color';
import Routing from 'Routing';


class DinoBPContainer extends Component {

  componentDidMount() {
    this._apiGetDinoBpCards();
  }

  render() {
    const { dataCards, isLoadingDinoBP } = this.props;

    if (isLoadingDinoBP && (!dataCards || dataCards.length === 0)) {
      return this.renderLoading();
    }

    return this.renderContent();
  }

  renderContent() {
    const { dataCards } = this.props;

    // Show card view
    if (dataCards && dataCards.length > 0) {
      return <DinoBPCardContainer />
    }

    // Show default view
    return (
      <View style={styles.container}>
        <Text style={ [Texts.textNormal, Texts.textColorBlack] }>{strings('dinoBP.descriptionAddCard')}</Text>
        <Button
          title={strings('button.addCard')}
          containerViewStyle={ [Buttons.containerButtonAllWidth, styles.containerButton] }
          buttonStyle={Buttons.buttonPrimary}
          textStyle={ [Buttons.buttonText, Texts.textColorWhite] }
          color={Color.white}
          onPress={ this._onPressCardAdd }
        />
      </View>
    );
  }

  renderLoading() {
    return (
      <View style={styles.containerLoading}>
        <Loading transparent={true} visible={true} />
      </View>
    )
  }

  /** PRIVATE METHODS **/
  _apiGetDinoBpCards = () => {
    this.props.apiGetDinoBPCards();
  };

  _onPressCardAdd = () =>{
    Routing.route(Routing.myAccountDinoBPCardAdd, {isIntoMyAccount: false}); //Todo era true
  };
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: Style.PADDING
  },
  containerButton: {
    marginTop: Style.PADDING
  },
  containerLoading: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center'
  }
});

const mapStateToProps = ({ DinoBPReducer }) => {
  const { dataCards, isLoadingDinoBP } = DinoBPReducer;
  return { dataCards, isLoadingDinoBP };
};

const mapStateToPropsAction = {
  apiGetDinoBPCards
};

export default connect(mapStateToProps, mapStateToPropsAction)(DinoBPContainer);
