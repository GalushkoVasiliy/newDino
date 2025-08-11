import React, {Component} from "react";
import {connect} from "react-redux";
import {SafeAreaView} from "react-native-safe-area-context";
import {Image, ScrollView, Text, View} from "react-native";
import {Button} from "react-native-elements";
import {Buttons, Forms, Style, Texts} from "../../resources/styles";
import {AsyncImage, CheckBoxItem, FloatingCloseButton, LinkLegal} from "../../components";
import {strings} from "../../resources/locales/i18n";
import {apiPostCustomerModalAlerts, setModalAlertsState} from "./ModalAlertsActions";
import ManagerModalAlerts, {modalType} from "./ManagerModalAlerts";
import {localAssets} from "../../resources/assets/assets";
import Color from "../../resources/values/Color";

class ModalAlertsContainer extends Component {

  componentDidMount() {
    this.props.setModalAlertsState({prop:'checkBoxTerms', value: false })
  }


  render() {
    const {imagesBaseHost, dataModalAlerts, checkBoxTerms, isPostCustomerModalAlerts} = this.props;

    const infoModal= ManagerModalAlerts.getModalByType(dataModalAlerts, modalType.MODAL)

    const id = ManagerModalAlerts.getId(infoModal)
    const image = ManagerModalAlerts.getImage(infoModal)
    const canClose = ManagerModalAlerts.getCanClose(infoModal)
    const message = ManagerModalAlerts.getMessage(infoModal)
    const buttonText = ManagerModalAlerts.getButtonText(infoModal)
    const canBlock = ManagerModalAlerts.getCanBlock(infoModal)
    const name = ManagerModalAlerts.getName(infoModal)
    const blockText = ManagerModalAlerts.getBlockText(infoModal)

    return (
      <SafeAreaView style={{flex:1}}>
        <View style={{flex:1}}>
        <ScrollView>
          <View style={{padding:Style.PADDING,}} >
            <View style={{flex:1, flexDirection: 'row', }}>
              <Text style={[Texts.titleBig, Texts.textColorPrimary, {flex: 1 }]}>{name}</Text>
              {canClose ? <View style={{flex:0.10}}><FloatingCloseButton containerStyle={{paddingTop: 0, alignItems: 'flex-end', paddingRight: 0,}}/></View> : <></>}
            </View>
            {image ?
              <AsyncImage
                style={{width: '100%', height: 250}}
                source={{uri: imagesBaseHost + image}}
                resizeMode={'contain'}
                placeholderImage={localAssets.imgPlaceholder}
                placeholderColor={Color.white}
              /> : <></>}
            <Text style={Texts.textNormal}>
              {message}
            </Text>

            {canBlock ?
            <CheckBoxItem
              field={'checkBoxTerms'}
              textStyle={Forms.checkBoxNormalText}
              text={''}
              value={checkBoxTerms}
              textComponent={
                <LinkLegal
                  containerStyle={ Forms.checkBoxLinkContainer }
                  textStyle={ Forms.checkBoxText }
                  text1={ blockText || strings('placeholder.notShowNoticeAgain') }
                  text2={ '' }
                  text3={ '' }
                  onPress1={ ()=>null }
                  onPress2={ ()=> null }
                />
              }
              onPress={() => this.props.setModalAlertsState({prop:'checkBoxTerms', value: !checkBoxTerms})}
            />
            :
            <></>
            }

          </View>





        </ScrollView>

          {buttonText ?
            <Button
              title={ !isPostCustomerModalAlerts ? buttonText : ''}
              containerViewStyle={ [Buttons.containerButtonAllWidth, {paddingHorizontal: Style.PADDING}]}
              buttonStyle={ [Buttons.buttonPrimary, {marginTop: 0, marginBottom: Style.PADDING}] }
              textStyle={ [Buttons.buttonText, Texts.textColorWhite] }
              color={Color.white}
              loading={isPostCustomerModalAlerts}
              onPress={ !isPostCustomerModalAlerts ? () => this._apiPostCustomerModalAlerts(id) : null }
            />

            :
            <></>
          }

        </View>
      </SafeAreaView>
    );
  }

  _apiPostCustomerModalAlerts(id) {
    this.props.apiPostCustomerModalAlerts(id)

  }

}


const mapStateToProps = ({AppReducer,ModalAlertsReducer}) => {
  const { imagesBaseHost } = AppReducer
  const { dataModalAlerts, checkBoxTerms, isPostCustomerModalAlerts } = ModalAlertsReducer

  return {
    dataModalAlerts, checkBoxTerms, imagesBaseHost, isPostCustomerModalAlerts
  };
};

const mapStateToPropsAction = {
  apiPostCustomerModalAlerts,
  setModalAlertsState
};

export default connect(mapStateToProps, mapStateToPropsAction)(ModalAlertsContainer);
