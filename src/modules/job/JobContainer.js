import React, {Component} from 'react';
import {Linking, StyleSheet, Text, View} from 'react-native';
import Config from 'react-native-config';
import {Button} from 'react-native-elements';

// Components
import TextInputLayoutPickerItem from '../../components/TextInputLayoutPickerItem';
// Resources
import {strings} from 'resources/locales/i18n';
import {Buttons, Style, Texts} from 'resources/styles';
import Color from 'resources/values/Color';
import {connect} from 'react-redux';

const array =[
  {value: 0, label: strings("job.selectAnIsland")},
  {value: 1, label: "Gran Canaria"},
  {value: 2, label: "Tenerife"},
  {value: 3, label: "Fuerteventura"},
  {value: 4, label: "Lanzarote"},
  {value: 5, label: "La Palma"},
];


class JobContainer extends Component {

  state = {
    idSelect: 0
  };

  render() {
    return (
      <View style={styles.container}>
        {this.renderTitle()}
        {this.renderTextDetail(strings('job.firstParagraphDescription'))}
        {this.renderTextDetail(strings('job.secondParagraphDescription'))}
        {this.renderPicker()}
        {this.renderButton()}
      </View>
    )
  }

  renderTitle() {
    return (
      <View style={styles.containerDetails}>
        <Text style={[Texts.title, {color: Color.second}]}>
          {strings('title.job')}
        </Text>
      </View>
    )
  }

  renderTextDetail(text){
    return (
      <View style={ styles.containerDetails }>
        <Text style={[ Texts.textNormal ]}>
          {text}
        </Text>
      </View>
    )
  }

  renderPicker(){
    const { idSelect } = this.state;
    return (
      <View style={ styles.containerButton }>
        <TextInputLayoutPickerItem
          data={array}
          idSelect={ idSelect }
          field={'idSelect'}
          onChange={this._handleValueChange}
        />
      </View>
    )
  }

  renderButton(){
    const { idSelect } = this.state;
    if (idSelect === 0){
      return (<View/>)
    }
    return(
      <View style={styles.containerButton}>
        <Button
          title={ strings('button.accessPortalWork') }
          textStyle={[Buttons.buttonText, Texts.textColorPrimary]}
          buttonStyle={[
            Buttons.buttonWhitePrimaryBorder,
          ]}
          onPress={() => this._onPressButton()}
          containerViewStyle={[Buttons.containerButtonAllWidth, {marginBottom: Style.PADDING} ]}
        />
      </View>
    )
  }

  /** PRIVATE METHODS **/
  _handleValueChange = (prop, value) => {
    this.setState({
      idSelect: value
    })
  };

  _onPressButton() {
    const { idSelect } = this.state;
    const { employeeUrl } = this.props;

    if (idSelect === 1 ) {
      Linking.openURL(employeeUrl).catch( error => console.error('An error occurred', error) )
    } else {
      Linking.openURL(employeeUrl).catch( error => console.error('An error occurred', error) )
    }
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Color.white
  },

  containerPicker: {
    padding: Style.PADDING,
    paddingTop: 0,
    paddingBottom: 0
  },

  containerButton: {
    paddingLeft: Style.PADDING,
    paddingRight: Style.PADDING,
  },

  containerDetails: {
    padding: Style.PADDING,
    paddingBottom: 0,
  },
});

const mapStateToProps = ({ AppReducer }) => {
  const { employeeUrl } = AppReducer;

  return {
    employeeUrl
  };
};


export default connect(mapStateToProps, null)(JobContainer);

