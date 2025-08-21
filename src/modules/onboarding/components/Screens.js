import React from 'react';
import {StyleSheet, Text, View, Image, ScrollView, TouchableOpacity} from 'react-native';
import {Button} from 'react-native-elements';

// Resources
import Color from 'resources/values/Color';
import {Buttons, Style, Texts} from 'resources/styles';
import {strings} from '../../../resources/locales/i18n';
import {AsyncImage} from '../../../components';

export const Screens = (props) => {
  const { imageBackground, icon, description, title } = props;

  return (
    <View style={styles.container}>

      <AsyncImage
        source={{uri: imageBackground}}
        style={{ width: '100%', height: '100%', }}
        resizeMode={'cover'}
        placeholderColor={Color.primary}
      />

      <View style={styles.containerAbsolute}>
        <View style={styles.containerSlide}>

          <Image
            style={styles.icon}
            source={{uri: icon}}
            resizeMode={'contain'}
          />

          <Text style={[Texts.titleBigger, Texts.textColorWhite, Texts.alignCenter, {marginTop: Style.PADDING5}]}>
            {title}
          </Text>

          {renderPagination(props)}

          <ScrollView showsVerticalScrollIndicator={false}>
            <Text style={[Texts.titleBig, Texts.textColorWhite, Texts.alignCenter, {fontWeight: '700',}]}>
              {description}
            </Text>
          </ScrollView>

          {renderButton(props)}
        </View>
      </View>

    </View>
  );
};

const renderButton = (props) => {

  const { isTheLast, loading, onPressFinish, titleButton } = props

  if (!isTheLast){
    return <View/>
  }

  let title = titleButton ? titleButton : strings('onBoarding.textButton');

  return (
    <View style={styles.containerButton}>
      <TouchableOpacity
        onPress={!loading ? onPressFinish : null}
        style={[Buttons.buttonPrimary, styles.button]}
      >
        <Text style={[Buttons.buttonText, Texts.textColorWhite, Texts.alignCenter]}>{!loading ? title : ''}</Text>
      </TouchableOpacity>
      {/* <Button
        title={!loading ? title : ''}
        containerViewStyle={ [Buttons.containerButtonAllWidth, styles.containerButton, {alignItems: 'center', backgroundColor: 'yellow'}] }
        buttonStyle={ [Buttons.buttonPrimary, styles.button, {alignItems: 'center'}] }
        textStyle={ [Buttons.buttonText, Texts.textColorWhite, Texts.alignCenter, { width: '100%', textAlign: 'center' }] }
        color={Color.white}
        loading={loading}
        onPress={!loading ? onPressFinish : null}
      /> */}
    </View>
  );
};


const renderPagination = (props) => {
  const { description, title } = props

  if (!description || !title) {
    return <View/>
  }

  const ActiveDot = <View style={[styles.dot, styles.activeDot]} />

  let dots = [];

  for (let key = 0; key < 7; key++) {
    dots.push(React.cloneElement(ActiveDot, { key }))
  }

  return (
    <View style={styles.pagination} pointerEvents="none">
      {dots}
    </View>
  );
};

const styles = StyleSheet.create({
  button: {
    backgroundColor: Color.third,
    marginTop: Style.PADDING_LESS5,
    justifyContent: 'center',
    alignItems: 'center',
    width: 250,
  },
  container: {
    flex: 1,
    justifyContent:'center',
    alignItems:'center'
  },
  containerAbsolute: {
    position: "absolute",
    alignItems:"center",
    justifyContent: "center",
    bottom:0,
    top: 0,
    left:0,
    right:0,
  },
  containerButton: {
    marginTop: 0,
    marginBottom: Style.PADDING_LESS5,
    justifyContent: 'center',
    alignItems: 'center'
  },
  containerSlide: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    margin: Style.PADDING,
    marginBottom: 80,
    marginTop: Style.PADDING5,
  },
  icon: {
    width: 150,
    height: 150,
    tintColor: 'white'
  },
  text: {
    marginTop: Style.PADDING5
  },
  dot: {
    width: Style.PADDING_LESS5,
    height: Style.PADDING_LESS5,
    backgroundColor: 'transparent',
    borderColor: Color.white,
    borderWidth: 1,
    borderRadius: Style.PADDING_LESS7,
    marginLeft: Style.PADDING_LESS2,
    marginRight: Style.PADDING_LESS2,
    marginTop: Style.PADDING_LESS5,
    marginBottom: Style.PADDING_LESS5
  },
  activeDot: {
    backgroundColor: Color.white,
  },
  pagination: {
    margin: 10,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'flex-end',
    backgroundColor: 'transparent'
  },
});
