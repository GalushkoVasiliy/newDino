import React from 'react'
import {
  FlatList,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import { Rating, AirbnbRating } from 'react-native-ratings';
import {FormInput} from 'react-native-elements';
// Components
import {AsyncImage, CheckBoxItem} from 'components';

// Resources
import {strings} from 'resources/locales/i18n';
import {Forms, SizeType, Style, Texts} from 'resources/styles/index';
import Color from 'resources/values/Color';
import {getItemEmployeeId, getItemEmployeeName} from '../RatingActions';
import Routing from '../../../Routing';


const RatingForm = (props) => {
  const {
    containerStyle, checkBoxRate, comments, dataOptions, title, error, allowComments, allowScore, loading,
    onValueChange, requiredQuestion, page
  } = props;

  let hasError = false;
  let elementError = '';

  if (error) {
    error.map((item) => {
      if (item.key === 'comments') {
        hasError = true;
        return elementError = item;
      }
    });
  }

  const borderColor  = error && allowScore && !checkBoxRate ? Color.redError : Color.grayInputBorder;
  const borderWidth  = error && allowScore && !checkBoxRate ? 1 : 0;
  const borderRadius = SizeType.BORDER_RADIUS;

  return (
    <KeyboardAvoidingView
      behavior={ Platform.OS === 'ios' ? 'padding' : undefined }
    >
      <View style={ [styles.container, containerStyle] }>

        {/* Image */}
        {renderIcon(props)}

        {/* Title */}
        <Text style={ [Texts.titleBig, Texts.textColorBlack, Texts.alignCenter, { fontWeight: '600', marginBottom: 0}] }>
          {title}
        </Text>

        {/* Content */}
        <View style={[
          styles.containerContentFlatList,
          {
            borderColor: borderColor,
            borderWidth: borderWidth,
            borderRadius: borderRadius
          }
        ]}>
          <View style={styles.containerContent}>

            {renderInfoEmployee(props)}

          </View>

          { //array1.find(element => element > 10)
            allowScore &&
              <View style={{ width: '100%', alignItems: 'center', justifyContent: 'center', marginBottom: 10 }} >
                <AirbnbRating
                  count={dataOptions.length}
                  reviewColor={Color.second}
                  selectedColor={Color.second}
                  //reviews={dataOptions.map((item) => {return item.label})}
                  reviews={['', '', '', '', '']}
                  defaultRating={0}
                  onFinishRating={(position) => { onValueChange('checkBoxRate', dataOptions[position - 1].value, page) }}
                  size={35}
                  starStyle={{  marginLeft: Style.PADDING_LESS8, marginRight: Style.PADDING_LESS8 }}
                />
              </View>
            }

        </View>

        {/* Message */}
        {renderInputLayoutError(error && !allowScore && !comments)}
        {
          allowComments &&
          <FormInput
            ref={(input) => this.comments = input}
            placeholder={!allowScore && requiredQuestion ? strings('placeholder.addComments') : strings('placeholder.addCommentsOptional')}
            containerStyle={[
              Forms.input,
              Forms.inputArea,
              {
                borderColor: error && !allowScore && !comments ? Color.redError : Color.grayInputBorder,
                borderBottomColor: error && !allowScore && !comments ? Color.redError : Color.grayInputBorder
              }
            ]}
            inputStyle={ [Forms.inputText, Forms.inputTextArea, Texts.textColorSecond] }
            multiline={true}
            placeholderTextColor={Color.gray}
            underlineColorAndroid={'transparent'}
            returnKeyType={'done'}
            defaultValue={comments}
            onChangeText={ (text) => onValueChange('comments', text, page) }
            onSubmitEditing={() => Keyboard.dismiss()}
          />
        }


        {renderError(error)}

      </View>
    </KeyboardAvoidingView>
  );
};


const renderIcon = (props) =>{
  const { employeeName, icon, image, imagesBaseHost} = props


  if(!icon && icon.length === 0 && !image && image.length === 0 ) {
    return (<View/>)
  }

  if (image){
    return (
      <View style={styles.containerImage}>
        <TouchableOpacity
          onPress={() => Routing.route(Routing.ratingGallery, {image: image, title: employeeName})}>
          <AsyncImage
            style={styles.image}
            source={{ uri: image }}
            placeholderImage={{ uri: `${imagesBaseHost}${icon}` }}
            placeholderColor={"transparent"}
            resizeMode={'contain'}
          />
        </TouchableOpacity>
      </View>
    )
  }

  return(
    <View style={styles.containerImage}>
      <AsyncImage
        style={styles.image}
        placeholderImage={{ uri: `${imagesBaseHost}${icon}` }}
        placeholderColor={"transparent"}
        resizeMode={'contain'}
      />
    </View>
  )
}

const renderInfoEmployee = (props) => {
  const {employeeId, employeeName} = props

  if (employeeId !== ''&& employeeName !== ''){
    return(
      <View style={{flex:1, alignItems:'center', marginTop: Style.PADDING}}>
        <Text style={[Texts.textNormal, Texts.alignCenter, Texts.textColorBlack]}>{employeeId} - {employeeName}</Text>
      </View>
    )
  }

  return (<View/>)

}


RatingForm.defaultProps = {
  checkBoxRate:   '',
  comments:       '',
  image:          '',
  dataOptions:    [],
  title:          ''
};

const renderError = (error) => {
  if (error){
    return (
      <Text style={Forms.error}>
        {strings('placeholder.formError')}
      </Text>
    );
  }
  return <View/>
};

const renderInputLayoutError = (hasError) => {
  if (hasError) {
    return (
      <View style={Forms.inputLayoutError}>
        <Text style={Forms.inputLayoutTextError}>{strings('contact.error.invalidMessage')}</Text>
      </View>
    )
  }

  // No error
  return <View/>
};

const renderItem = (item, props) => {
  const { checkBoxRate, error, onValueChange } = props;
  const { value, label } = item;

  return (
    <View style={styles.containerItem}>
      <CheckBoxItem
        containerStyle={styles.containerItemCheckBox}
        textStyle={ [Texts.textNormal, Texts.textColorBlack] }
        text={label}
        // error={error}
        value={checkBoxRate === value}
        onPress={() => onValueChange('checkBoxRate', value)}
      />
    </View>
  )
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    alignItems: 'center'
  },
  containerContent: {
    flexDirection: 'row'
  },
  containerContentFlatList: {
    width: '100%',
    alignItems: 'flex-start'
  },
  containerFlatList: {
    paddingVertical: Style.PADDING
  },
  containerImage: {
    width: '100%',
    height: Style.DEVICE_WIDTH / 2.4, //1.8
    paddingVertical: Style.PADDING,
  },
  containerItem: {
    flexDirection: 'row',
    justifyContent: 'center',
    paddingHorizontal: Style.PADDING,
    paddingVertical: Style.PADDING_LESS5
  },
  containerItemCheckBox: {
    alignItems: 'center',
    marginTop: 0
  },
  image: {
    width: '100%',
    height: '100%'
  }
});

export default RatingForm;
