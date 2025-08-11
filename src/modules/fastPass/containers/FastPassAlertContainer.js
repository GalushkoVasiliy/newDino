import React, { Component } from 'react';
import {
  FlatList,
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  TouchableOpacity,
  Platform
} from 'react-native';
import {strings} from '../../../resources/locales/i18n';
import {Texts} from '../../../resources/styles';
import Color from '../../../resources/values/Color';

import {connect} from 'react-redux';
import Routing from '../../../Routing';



class FastPassAlertAppContainer extends Component {

  render(){
    const {isActive} = this.props

    if (isActive){
      return(
        <TouchableOpacity style={[styles.container]} onPress={ () => this.onPressAlert()}>
          <SafeAreaView>
            <View style={Platform.OS !== 'ios' && styles.containerAndroid}>
              <Text
                style={[
                  Texts.title, Texts.textColorWhite, Texts.alignCenter,
                  Platform.OS !== 'ios' && styles.textAndroid,
                  {fontWeight: '400',}]}>
                {strings("fastPass.alertView")}
              </Text>
            </View>
          </SafeAreaView>
        </TouchableOpacity>
      )
    }
    return(<View/>)
  }

  onPressAlert(){
    if ( Routing.currentScene() !== Routing.fastPassQR){
      Routing.route(Routing.fastPassQR)
    }
  }
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: Color.primary,
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  containerAndroid:{
    height: 50,
    alignItems: 'center',
    justifyContent: 'center'
  },
  textAndroid:{
    marginBottom: 0
  }
});

const mapStateToProps = ({ FastPassReducer }) => {
  const { isActive } = FastPassReducer;

  return {
    isActive
  };
};

export default connect(mapStateToProps, null)(FastPassAlertAppContainer);
