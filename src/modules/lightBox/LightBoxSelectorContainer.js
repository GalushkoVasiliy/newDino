import React, { Component } from 'react';
import {
  Animated,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
// Components
import {Link} from '../../components';

// Resources
import {strings} from '../../resources/locales/i18n';
import {Style, Texts} from '../../resources/styles'
import Color from '../../resources/values/Color';
import Routing from '../../Routing';


const TRANSITION = 300;  // 0.3 seconds

class LightBoxSelectorContainer extends Component<Props> {

  state = {
    selectedId: -1,
    opacity: new Animated.Value(0)
  };

  componentDidMount() {
    this._animationStart();
    console.log("componentDidMount", this.props)
  }

  render() {
    return (
      <Animated.View style={[styles.container, { opacity: this.state.opacity }]}>
        <View style={styles.containerContent}>
          {this.renderHeader()}
          {this.renderContent()}
        </View>
      </Animated.View>
    );
  }

  renderContent() {
    const { data } = this.props?.route?.params;

    return (
      <View style={styles.containerFlatList}>
        <FlatList
          extraData={this.state}
          data={data || []}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({item, index}) => this._renderItem(item, index)}
        />
      </View>
    );
  }

  renderHeader() {
    return (
      <View style={styles.containerHeader}>
        <View style={styles.containerHeaderButton}>
          <Link
            containerStyle={{ flex: 1 }}
            textStyle={ [Texts.textNormal, Texts.textColorPrimary, Texts.alignCenter, {textDecorationLine: 'none'}] }
            onPress={this._onPressCancel}
          >
            {strings('button.cancel')}
          </Link>
        </View>
        <View style={styles.containerHeaderSpace}/>
        <View style={styles.containerHeaderButton}>
          <Link
            containerStyle={{ flex: 1 }}
            textStyle={ [Texts.textNormal, Texts.textColorPrimary, Texts.alignCenter, {textDecorationLine: 'none'}] }
            onPress={this._onPressAccept}
          >
            {strings('button.accept')}
          </Link>
        </View>
      </View>
    )
  }

  /** PRIVATE METHODS **/
  _animationEnd = () => {
    Animated.timing(this.state.opacity, {
      duration: TRANSITION,
      toValue: 0,
    }).start((finished) => {
      finished && this._close()
    });
  };

  _animationStart = () => {
    Animated.timing(this.state.opacity, {
      duration: TRANSITION,
      toValue: 1,
    }).start();
  };

  _close = () => {
    Routing.pop();
  };

  _onPressAccept = () => {
    const { callBackSuccess } = this.props?.route?.params;
    const { selectedId } = this.state;

    if (callBackSuccess && selectedId !== -1 ) {
      callBackSuccess(this.state.selectedId);
    }
    this._animationEnd();
  };

  _onPressCancel = () => {
    this._animationEnd();
  };

  _onPressItem = async(item, index) => {
    if (__DEV__) console.log("_onPressItem: ", item);
    await this.setState({
      selectedId: item.id,
    });
  };

  _renderItem = (item, index) => {
    const { selectedItem } = this.props?.route?.params;
    const { selectedId }   = this.state;
    const backgroundColor  = ((selectedId === -1 && selectedItem === item.id) || selectedId === item.id) ? Color.second : Color.white;
    const textColorName    = ((selectedId === -1 && selectedItem === item.id) || selectedId === item.id) ? Color.white : Color.primary;
    const textColorAddress = ((selectedId === -1 && selectedItem === item.id) || selectedId === item.id) ? Color.white : Color.gray;

    return (
      <TouchableOpacity
        style={ [styles.containerItem, {backgroundColor: backgroundColor}] }
        onPress={ () => this._onPressItem(item, index) }
      >
        <Text style={ [Texts.textNormal, Texts.textColorPrimary, {color: textColorName}] }>
          {item.name}
        </Text>
        <Text style={ [Texts.textSmall, Texts.textColorGray, {color: textColorAddress}] }>
          {item.address}
        </Text>
      </TouchableOpacity>
    )
  };
}

const height     = Style.DEVICE_HEIGHT / 2.5;
const width      = Style.DEVICE_WIDTH;
const heightItem = (Style.DEVICE_HEIGHT / 2.5) / 5;
const styles = StyleSheet.create({
  container: {
    // flex: 1,
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(00,00,00,0.8)',
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    justifyContent: 'flex-end',
    alignItems: 'center'
  },
  containerContent: {
    width: width,
    height: height,
    backgroundColor: Color.white,
  },
  containerFlatList: {
    flex: 0.85
  },
  containerHeader: {
    flex: 0.15,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderColor: Color.lightGrey
  },
  containerHeaderButton: {
    flex: 0.25,
    height: '100%',
    justifyContent: 'center'
  },
  containerHeaderSpace: {
    flex: 0.5
  },
  containerItem: {
    minHeight: heightItem,
    justifyContent: 'center',
    paddingLeft: Style.PADDING,
    paddingRight: Style.PADDING
  }
});

export default LightBoxSelectorContainer;
