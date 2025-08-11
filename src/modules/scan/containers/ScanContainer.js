import React, {Component} from 'react';
import {Image, Platform, StyleSheet, Text, TouchableOpacity, Vibration, View} from 'react-native';
// import Sound from 'react-native-sound'
import {connect} from 'react-redux';
import {Camera, useCameraDevices} from 'react-native-vision-camera';
// import {useScanBarcodes, BarcodeFormat} from 'vision-camera-code-scanner';
import {Button} from 'react-native-elements';
// Actions
import {apiGetScan} from 'modules/scan/ScanActions';

// Components
import {Loading} from 'components';

// Resources
import {localAssets} from 'resources/assets/assets';
import {strings} from 'resources/locales/i18n';
import {Buttons, Forms, Style, Texts} from 'resources/styles';
import Color from 'resources/values/Color';
import Routing from 'Routing';
import ModalInfoTicket from 'modules/scan/components/ModalInfoTicket';

const DURATION = 500;
let beep;

// Хук для работы с камерой
const useCamera = (isProduct, onBarcodeRead) => {
  const devices = useCameraDevices();
  const device = devices.back;
  
  // const [frameProcessor, barcodes] = useScanBarcodes([
  //   isProduct ? BarcodeFormat.EAN_13 : BarcodeFormat.QR_CODE
  // ], {
  //   checkInverted: true,
  // });

  React.useEffect(() => {
    if (barcodes.length > 0 && onBarcodeRead) {
      onBarcodeRead(barcodes[0].rawValue);
    }
  }, [barcodes, onBarcodeRead]);

  return { device, frameProcessor };
};

// Компонент камеры
const CameraComponent = ({ isProduct, onBarcodeRead, scanning, style }) => {
  const { device, frameProcessor } = useCamera(isProduct, onBarcodeRead);

  if (!device || !scanning) {
    return null;
  }

  return (
    <Camera
      style={style}
      device={device}
      isActive={scanning}
      frameProcessor={frameProcessor}
      frameProcessorFps={5}
      format={{
        photoWidth: 1920,
        photoHeight: 1080,
      }}
    />
  );
};

class ScanContainer extends Component {

  state = {
    modal: false,
    scanning: true,
    visible: true,
    hasPermission: false
  };

  componentDidMount() {
    const { modalInfo, showInfo, isProduct } = this.props;

    if (modalInfo){
      if (showInfo){
        this.setState({scanning: false})
      }
    }

    this._initSound();
    this._requestCameraPermission();
  }

  _requestCameraPermission = async () => {
    const permission = await Camera.requestCameraPermission();
    this.setState({ hasPermission: permission === 'granted' });
  };

  render() {
    return (
      <View style={styles.container}>
        {this.renderModal()}
        {this.renderCamera()}
        {this.renderPreview()}
      </View>
    );
  }

  renderCamera() {
    const { isProduct } = this.props;
    const { scanning, hasPermission } = this.state;

    if (!scanning || !hasPermission) {
      return this.renderNoCameraAuthorized();
    }

    return (
      <CameraComponent
        isProduct={isProduct}
        onBarcodeRead={this._onBarcodeRead}
        scanning={scanning}
        style={styles.containerCamera}
      />
    );
  }

  renderModal() {
    const { modalInfo, showInfo } = this.props;

    // Wait until view is mounted
   setTimeout( () => {
      this.setState({ modal: true })
    }, 100);

    return(
      <View>
        {
          modalInfo !== undefined && modalInfo && showInfo &&
          <ModalInfoTicket
            visible={this.state.visible}
            onPress={this._onPressCloseModal}
          />
        }
      </View>
    );
  }

  renderNoCameraAuthorized() {
    const { hasPermission } = this.state;
    
    if (hasPermission === false) {
      return (
        <View style={styles.containerCameraUnauthorized}>
          <Text style={[Texts.textNormal, Texts.alignCenter, {padding: Style.PADDING}]}>
            {strings('scan.cameraNoAuthorized')}
          </Text>
        </View>
      );
    }

    return (
      <View style={styles.containerCameraUnauthorized}>
        <Text style={[Texts.textNormal, Texts.alignCenter, {padding: Style.PADDING}]}>
          {strings('scan.permissionMessage')}
        </Text>
      </View>
    );
  }

  renderPreview() {
    const { descriptionText, isLoading } = this.props;
    let showText = strings('scan.descriptionTicket')

    if (descriptionText) {
      showText = descriptionText
    }
    else if(!this.props.modalInfo){
      showText = strings('scan.description')
    }

    return (
      <View style={styles.containerPreview}>
        <View style={styles.containerTop}/>
        {/* Scan area */}
        <View style={styles.containerScan}>
          <View style={styles.containerScanBorder}/>
          <View style={styles.containerScanMiddle}>
            {
              !this.state.scanning &&
              <Button
                title={strings('button.initCamera')}
                containerViewStyle={ [Buttons.containerButtonAllWidth, Forms.width2] }
                buttonStyle={Buttons.buttonTransparent}
                textStyle={ [Texts.title, Texts.textColorPrimary, {fontWeight: 'normal'}] }
                onPress={ () => this.setState({ scanning: true }) }
              />
            }
          </View>
          <View style={styles.containerScanBorder}/>
        </View>
        {/* Bottom area */}
        <View style={styles.containerBottom}>
          {/* Description*/}
          <View style={{ flex: 0.3, justifyContent: 'flex-start', alignItems: 'center', paddingTop: Style.PADDING3}}>
            <Text style={ [Texts.textNormal, Texts.textColorWhite, styles.textDescription] }>
              {showText}
            </Text>
          </View>
          {/* Loading */}
          <View style={{ flex: 0.3, justifyContent: 'center', alignItems: 'center'}}>
            <Loading transparent={true} visible={isLoading}/>
          </View>

          {/* Button */}
          {this.props.modalInfo === undefined &&
          <View style={{ flex: 0.4, justifyContent: 'flex-start', alignItems: 'center'}}>
            <TouchableOpacity
              style={ [Forms.width12, Buttons.buttonPrimary, styles.buttonScannedRecently] }
              onPress={this._onPressScannedRecently}
            >
              <Image
                style={styles.iconScannedRecently}
                source={localAssets.icBarcode}
                resizeMode={'contain'}
              />
              <Text style={ [Texts.textNormal, Texts.textColorWhite] }>
                {strings('button.scannedRecently')}
              </Text>
            </TouchableOpacity>
          </View>}
        </View>
      </View>
    );
  }

  /** CALLBACKS **/
  _callbackFinish = (data) => {
    const { callback } = this.props;

    if (callback) {
      return callback(data);
    }

    this._apiGetScan(data);
  };

  /** PRIVATE METHODS **/
  _onPressCloseModal = () => {
    this.setState({visible: false, scanning: true })
  };

  _apiGetScan = (ean) => {
    this.props.apiGetScan(this.props, ean);
  };

  _initSound = () => {
    // Sound.setCategory('Playback');
    // beep = new Sound('beep.mp3', Sound.MAIN_BUNDLE, (error) => {
      // if (error) {
        // console.log(error)
      // }
    // });
  };

  _onBarcodeRead = (data) => {
    console.log("BarcodeRead: ", data);
    this._vibrateAndSound();
    this.setState({ scanning: false });
    this._callbackFinish(data);
  };

  _onPressScannedRecently = () => {
    Routing.route(Routing.scanRecent);
  };

  _vibrateAndSound = () => {
    if (beep) {
      beep.play((success) => {
        if (!success){
          if (__DEV__) console.log('Sound did not play')
        }
      });
    }
    Vibration.vibrate(DURATION);
  }
}

const backgroundColor = 'rgba(00,00,00,0.8)';
const iconSize        = Style.ICON_SIZE;
const styles = StyleSheet.create({
  buttonScannedRecently: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  container: {
    flex: 1,
    flexDirection: 'column',
  },
  containerBottom: {
    flex: 0.5,
    backgroundColor: backgroundColor,
    paddingLeft: Style.PADDING3,
    paddingRight: Style.PADDING3
  },
  containerCamera: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'center'
  },
  containerCameraUnauthorized: {
    flex: 0.5,
    justifyContent: 'center',
    alignItems: 'center',
    padding: Style.PADDING3
  },
  containerPreview: {
    position: 'absolute',
    width: '100%',
    height: '100%'
  },
  containerScan: {
    flex: 0.41,
    flexDirection: 'row',
    backgroundColor: 'transparent'
  },
  containerScanBorder: {
    flex: 0.08,
    backgroundColor: backgroundColor,
  },
  containerScanMiddle: {
    flex: 0.84,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'transparent'
  },
  containerTop: {
    flex: 0.1,
    backgroundColor: backgroundColor
  },
  iconScannedRecently: {
    width: iconSize,
    height: iconSize,
    tintColor: Color.white,
    marginRight: Style.PADDING_LESS4
  },
  textDescription: {
    textAlign: 'center',
    marginTop: Style.PADDING
  }
});

const mapStateToProps = ({ ScanReducer, UserReducer, DigitalTicketReducer }) => {
  const { error, isLoading } = ScanReducer;
  const { storeCode } = UserReducer;
  const { showInfo }  = DigitalTicketReducer;
  return {
    error, isLoading,
    storeCode,
    showInfo
  };
};

const mapStateToPropsAction = {
  apiGetScan
};

export default connect(mapStateToProps, mapStateToPropsAction)(ScanContainer);
