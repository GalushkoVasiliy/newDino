import React, {Component} from 'react';
import {StyleSheet, View, Text, TouchableOpacity, Image, FlatList, ScrollView} from 'react-native';
import {connect} from 'react-redux';
import {Buttons, ButtonSize, Style, Texts} from '../../../resources/styles';

// Actions
import {apiGetFastPassTimeslots, apiPostFastPassBook, setFastPassState} from '../actions/FastPassActions';

// Resources
import {localAssets} from '../../../resources/assets/assets';
import {strings} from '../../../resources/locales/i18n';
import {Button} from 'react-native-elements';
import Color from '../../../resources/values/Color';
import {Loading, NoData} from '../../../components';
import FastPassManager from '../FastPassManager';
import Routing from '../../../Routing';


class FastPassReservationContainer extends Component {

  componentDidMount() {
    this._apiGetFastPassTimeslots()
  }

  render() {
    return (
      this.renderContent()
    )
  }

  renderContent() {
    const { isLoadingFastPassTimeslots, isLoadingFastPass } = this.props
    if (isLoadingFastPassTimeslots || isLoadingFastPass) {
      return (
        <View style={styles.container}>
          <Loading transparent={true} visible={true} />
        </View>
      )
    }

    return (
      <View style={styles.container}>
        <ScrollView
          style={styles.containerScrollView}
          scrollIndicatorInsets={{ top: 1, bottom: 1 }}
          contentInsetAdjustmentBehavior="always"
        >
          {this.renderImage()}
          {this.renderTextInfoPersons()}
          {this.renderSelectPeople()}
          {this.renderTextInfoHours()}
          {this.renderSelectHours()}
          {this.renderButton()}
        </ScrollView>
      </View>
    )
  }

  renderButton() {
    const { isLoadingPostFastPassBook } =this.props
    return (
      <Button
        title={!isLoadingPostFastPassBook ? strings('scheduleReservation.reservation') : ""}
        containerViewStyle={ [Buttons.containerButtonAllWidth, { marginTop: Style.PADDING, marginBottom: Style.PADDING } ]}
        buttonStyle={Buttons.buttonPrimary}
        textStyle={Buttons.buttonText}
        onPress={!isLoadingPostFastPassBook ? () => this._apiPostFastPassTimeslots() : null}
        loading={isLoadingPostFastPassBook}
      />
    );
  }


  renderImage() {
    return(
      <View style={styles.containerImage} >
        <Image
          style={styles.imageFastPass}
          source={localAssets.icFastPass}
          resizeMode={'contain'}
        />
      </View>
    )
  }

  renderTextInfoPersons() {
    return(
      <View style={ styles.containerText }>
        <Text style={[Texts.textNormal]}>{strings("fastPass.chooseThePeople")}</Text>
      </View>
    )
  }

  renderTextInfoHours() {
    return(
      <View style={ styles.containerText }>
        <Text style={[Texts.textNormal]}>{strings("fastPass.chooseTheTime")}</Text>
      </View>
    )
  }

  renderSelectPeople(){
    const { fastPass } = this.props
    const { max_people } = fastPass
    let peopleNumber = []

    for (let i = 0; i < max_people; i++) {
      peopleNumber.push(i +1)
    }

    return(
      <FlatList
        data={peopleNumber}
        numColumns={6}
        keyExtractor={ (item, index) => index.toString() }
        renderItem={ ({ item }) => this._renderPeopleItem(item) }
      />
    )
  }

  renderSelectHours(){
    const { dataTimeslots } = this.props;
    return (
      <View style={{marginTop: 20}}>
        <FlatList
          data={dataTimeslots}
          numColumns={2}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({item, index}) => this._renderHoursItem(item, index)}
          //ListEmptyComponent={!isLoading && this._renderEmptyList}
          ListEmptyComponent={this._renderEmptyList()}
        />
      </View>
    );
  }


  /** PRIVATE METHODS **/
  _apiGetFastPassTimeslots(){
    this.props.apiGetFastPassTimeslots(this.props);
  }

  _apiPostFastPassTimeslots(){
    const { accessToken } = this.props;
    if (accessToken && accessToken.length > 0){
      return this.props.apiPostFastPassBook(this.props);
    }
    Routing.route(Routing.authScene, { postFastPassBook: true })

  }

  _handleValueChange = (prop, value) => {
    this.props.setFastPassState({ prop, value });
  };

  _selectSchedulePeople = (item) => {
    this._handleValueChange("schedulePeople",item);
    this.setState({ elementSelect: item })
  };

  _selectScheduleHours = (item) => {
    this._handleValueChange("scheduleHours",item);
    this.setState({ elementSelect: item })
  };

  _renderEmptyList = () => {
    return (
      <NoData
        textStyle={ [Texts.textNormal, Texts.alignCenter] }
      >
        {strings('home.emptyList')}
      </NoData>
    );
  };

  _renderPeopleItem(item){
    const { schedulePeople } = this.props;
    let isSelect = false;

     if (schedulePeople){
      isSelect = item === schedulePeople;
    }

    const buttonStyle = isSelect ? Buttons.buttonPrimary : Buttons.buttonWhitePrimaryBorder;
    return(
      <Button
        title={item}
        containerViewStyle={styles.containerButtonPeople}
        buttonStyle={ [buttonStyle, styles.buttonPeople] }
        color={isSelect ? Color.white : Color.primary}
        onPress={() => this._selectSchedulePeople(item)}
      />
    )
  }

  _renderHoursItem(item, index){
    const { scheduleHours } = this.props;

    let isSelect  = false;
    let endTime   = FastPassManager.getEndTime(item)
    let isActive  = FastPassManager.getIsPickable(item)
    let startTime = FastPassManager.getStartTime(item)

    if (scheduleHours){
      isSelect = item.id === scheduleHours.id;
    }

    const buttonStyle = isSelect ? Buttons.buttonPrimary : Buttons.buttonWhitePrimaryBorder;
    return(
      <Button
        title={`${startTime} - ${endTime}`}
        containerViewStyle={styles.containerButtonHours}
        buttonStyle={ [buttonStyle, styles.buttonHours] }
        color={isSelect ? Color.white : Color.primary}
        onPress={() => this._selectScheduleHours(item)}
        disabled={!isActive}
      />
    )
  }
}

const sizeButton         = ButtonSize.BUTTON_50;
const widthCalendarDays  = Style.CALENDAR_DAYS;
const widthCalendarHours = Style.CALENDAR_HOURS;

const styles = StyleSheet.create({
  buttonPeople: {
    width: '100%',
    height: sizeButton,
    marginTop: Style.PADDING_LESS5
  },
  buttonHours: {
    height: sizeButton,
    marginTop: 0,
  },
  container: {
    flex: 1,
  },
  containerButtonPeople: {
    width: widthCalendarDays,
    marginTop: 5,
    marginBottom: 2,
    marginLeft: 2,
    marginRight: 2,
  },
  containerButtonHours: {
    width: widthCalendarHours,
    marginTop: 5,
    marginBottom: 2,
    marginLeft: 2,
    marginRight: 2,
  },
  containerText: {
    marginTop: Style.PADDING_LESS5,
    justifyContent: 'center'
  },
  containerImage: {
    flex: 0.3,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center'
  },
  containerSchedule: {
    flex: 0.7,
    width: '100%',
    height: '100%',
    backgroundColor: 'red'
  },
  containerScrollView: {
    flex: 1,
    paddingLeft: Style.PADDING,
    paddingRight: Style.PADDING
  },
  imageFastPass: {
    width: 200,
    height: 200,
  },
});


const mapStateToProps = ({ AppReducer, ShopHomeReducer, UserReducer, FastPassReducer }) => {
  const { fastPass } = AppReducer;
  const { shop } = ShopHomeReducer;
  const { accessToken, storeCode } = UserReducer;
  const { dataTimeslots, scheduleHours, schedulePeople, isLoadingFastPassTimeslots, isLoadingPostFastPassBook, isLoadingFastPass} = FastPassReducer;
  return {
    fastPass,
    shop,
    accessToken, storeCode,
    dataTimeslots, scheduleHours, schedulePeople, isLoadingFastPassTimeslots, isLoadingPostFastPassBook, isLoadingFastPass
  };
};

const mapStateToPropsAction = {
  apiGetFastPassTimeslots,
  apiPostFastPassBook,
  setFastPassState
};

export default connect(mapStateToProps, mapStateToPropsAction)(FastPassReservationContainer);
