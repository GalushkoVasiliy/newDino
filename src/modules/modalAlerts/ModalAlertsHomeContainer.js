import React, {Component} from "react";
import {connect} from "react-redux";
import {Image, StyleSheet, Text, TouchableOpacity, View} from "react-native";
import {Style, Texts} from "../../resources/styles";
import { FloatingCloseButton} from "../../components";
import {apiPostCustomerModalAlerts, setModalAlertsState} from "./ModalAlertsActions";
import ManagerModalAlerts, {modalType, severityType} from "./ManagerModalAlerts";
import {localAssets} from "../../resources/assets/assets";
import Color from "../../resources/values/Color";

class ModalAlertsHomeContainer extends Component {

  componentDidMount() {
    this.props.setModalAlertsState({prop:'checkBoxTerms', value: false })
  }


  render() {
    const {dataModalAlerts, showAlertHome} = this.props;

    const infoModal = ManagerModalAlerts.getModalByType(dataModalAlerts, modalType.HEADER_FIXED)

    if (!infoModal || !showAlertHome){
      return <></>
    }

    const canClose = ManagerModalAlerts.getCanClose(infoModal)
    const message =  ManagerModalAlerts.getMessage(infoModal)
    const severity =  ManagerModalAlerts.getSeverityColor(infoModal)
    const id =  ManagerModalAlerts.getId(infoModal)


    return (
      <View style={{paddingHorizontal: Style.PADDING, flexDirection: 'row', height: Style.DEVICE_HEIGHT / 15,  backgroundColor: severity}}>

        <TouchableOpacity style={{flex:1, flexDirection: 'row',}} onPress={() => this._apiPostCustomerModalAlerts(id)} >
        <View style={{flex: 0.20, justifyContent:'center', }}>
          <Image source={localAssets.icWarning} style={styles.iconAlert2}  />
        </View>
        <View style={{flex: 1, justifyContent:'center', alignItems: 'center',}}>
          <Text numberOfLines={2} style={[Texts.title, Texts.textColorWhite, Texts.alignCenter, {marginBottom:0}]}>{message}</Text>
        </View>
        </TouchableOpacity>
        {canClose ? <View style={{flex:0.20, justifyContent:'center'}}>
          <FloatingCloseButton
            imageStyle={styles.iconAlert}
            containerStyle={{position:'relative',}}
            onPress={() => this.props.setModalAlertsState({prop:'showAlertHome', value: !showAlertHome})}/>
        </View>
          :
          <></>}
      </View>
    );
  }

  _apiPostCustomerModalAlerts(id) {
    this.props.apiPostCustomerModalAlerts(id)
    this.props.setModalAlertsState({prop:'showAlertHome', value: false})
  }

}

const iconSize = Style.ICON_SIZE;
const styles = StyleSheet.create({
  containerCloseButton: {
    position: 'absolute',
    top: 0,
    right: 0,
    padding: 30,
    zIndex: 2
  },
  iconAlert2: {
    height: '50%',
    width: '60%',
    tintColor: Color.white,
  },
  iconAlert: {
    height: iconSize,
    width: iconSize,
    tintColor: Color.white,
  },
});

const mapStateToProps = ({AppReducer,ModalAlertsReducer}) => {
  const { imagesBaseHost } = AppReducer
  const { dataModalAlerts, checkBoxTerms, isPostCustomerModalAlerts, showAlertHome } = ModalAlertsReducer

  return {
    dataModalAlerts, checkBoxTerms, imagesBaseHost, isPostCustomerModalAlerts, showAlertHome
  };
};

const mapStateToPropsAction = {
  apiPostCustomerModalAlerts,
  setModalAlertsState
};

export default connect(mapStateToProps, mapStateToPropsAction)(ModalAlertsHomeContainer);
