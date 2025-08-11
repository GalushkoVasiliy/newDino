import React, { Component } from 'react';
import {FlatList, StyleSheet, TouchableOpacity, Text, View, Image} from 'react-native';
import {connect} from 'react-redux';
import {apiGetAlerts, apiPutAlertsRead} from '../AlertsActions';
import {apiGetCoupons} from '../../coupones/CouponsActions';
import {NoData} from '../../../../components';
import {Texts} from '../../../../resources/styles';
import {strings} from '../../../../resources/locales/i18n';
import AlertsManager from '../managers/AlertsManager';
import {Style} from '../../../../resources/styles';
import Color from '../../../../resources/values/Color';
import {getAsset} from '../../../../resources/assets/assets';
import {onNotification} from '../../../../services/notifications/NotificationActions';

class AlertContainer extends Component {

  state = {
    assets: getAsset()
  };

  componentDidMount() {
    this._apiGetAlerts()
    this._apiGetCoupons()
  }

  render() {
    const { alertsData, isLoadingGetAlerts } = this.props
    return(
      <View style={styles.container}>
        <FlatList
          data={alertsData}
          refreshing={isLoadingGetAlerts}
          onRefresh={() => this._apiGetAlerts()}
          keyExtractor={ (item, index) => index.toString() }
          renderItem={({ item, index }) => this._renderItem(item, index)}
          ListEmptyComponent={!isLoadingGetAlerts && this._renderEmptyList()}
        />
      </View>
    )
  }

  _renderItem = (item) => {
    const id = AlertsManager.getId(item);
    const description = AlertsManager.getDescription(item);
    const title = AlertsManager.getTitle(item);
    const date = AlertsManager.getDateTime(item);
    const isReaded = AlertsManager.getIsReaded(item);
    const type = AlertsManager.getType(item);
    const pushData = AlertsManager.getPushData(item);
    const extraMessage = AlertsManager.getExtraMessage(item);
    const textColor = isReaded ? Texts.textColorGray: Texts.textColorBlack;

    return (
      <TouchableOpacity  style={styles.containerItem} onPress={() =>{this._onSelectAlert(pushData, id)}}>
        <View  style={{ flex: 0.75 }}>
          <Text style={[Texts.title, Texts.textColorPrimary, {marginBottom: Style.PADDING_LESS4, fontWeight: '700',}, isReaded ? Texts.textColorGray: Texts.textColorBlack]}>{title}</Text>
          <Text style={[Texts.textNormal, {marginBottom: Style.PADDING_LESS2}, isReaded ? Texts.textColorGrayDisabled: Texts.textColorGray]}>{description}</Text>
          <Text style={[Texts.textNormal, isReaded ? Texts.textColorGray: Texts.textColorBlack ]}>{extraMessage}</Text>
        </View>

        <View style={{ flex: 0.25 }}>
          <View style={{ flex:1, flexDirection:'row', justifyContent: 'flex-end', alignItems: 'center' }}>
            <Text style={[Texts.textNormal, isReaded ? Texts.textColorGray: Texts.textColorSecond]}>{date}</Text>
            <View style={styles.containerArrow}>
              <Image
                style={styles.image}
                source={this.state.assets['arrow-right']}
                resizeMode={ 'contain' }
              />
            </View>
          </View>
        </View>


      </TouchableOpacity>
    );
  };

  _renderEmptyList = () => {
    return (
      <NoData
        textStyle={ [Texts.textNormal, Texts.alignCenter] }
      >
        {strings('alerts.emptyList')}
      </NoData>
    );
  };

  /** PRIVATE METHOD **/
  _apiGetAlerts() {
    this.props.apiGetAlerts()
  }

  _apiGetCoupons = () => {
    this.props.apiGetCoupons();
    this.props.apiGetCoupons(true);
  };

  _apiPutAlertsRead(id) {
    this.props.apiPutAlertsRead(id)
  }

  _onSelectAlert(notification, id){
    onNotification(
      this.props,
      {data: notification},
      () => { }
    )
    this._apiPutAlertsRead(id);
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  containerItem: {
    flexDirection:'row',
    justifyContent: 'center',
    alignItems: 'flex-start',
    padding: Style.PADDING,
    borderColor: Color.grayBorderLineHeader,
    borderBottomWidth: 1,
  },
  containerArrow: {
    flex: 0.1,
    alignItems: 'center',
    justifyContent: 'center'
  },
  image: {
    width: 10,
    height: 10,
    tintColor: Color.black,
    marginLeft: Style.PADDING_LESS8
  },
});

const mapStateToProps = ({ AlertsReducer }) => {
  const { alertsData, isLoadingGetAlerts } = AlertsReducer;
  return { alertsData, isLoadingGetAlerts };
};

const mapStateToPropsAction = {
  apiGetAlerts,
  apiGetCoupons,
  apiPutAlertsRead,
};

export default connect(mapStateToProps, mapStateToPropsAction)(AlertContainer);
