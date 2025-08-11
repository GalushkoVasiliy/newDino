import React from 'react'
import {StyleSheet, Text, View} from 'react-native';
import { AirbnbRating } from 'react-native-ratings';

// Resources
import {Style, Texts, } from 'resources/styles/index';
import Color from 'resources/values/Color';


const RatingHomeServiceComponent = (props) => {
  const { comment, dataOptions, question, rate } = props;

  return (
    <View style={ [styles.container] }>

      {/* Title */}
      <View>
        <Text style={ [Texts.title, Texts.textColorPrimary, Texts.alignCenter] }>
          {question}
        </Text>
      </View>

      {renderRate(dataOptions, rate)}

      {/* Message */}
      <Text style={[Texts.textNormal, Texts.alignCenter, {marginTop: Style.PADDING, marginBottom: Style.PADDING}]}>
        {comment}
      </Text>
    </View>
  );
};

const renderRate = (dataOptions,rate) => {
  if(rate !== "0"){
    return(
      <AirbnbRating
        count={dataOptions.length}
        //reviews={dataOptions.map((item) => {return item.label})}
        reviews={['', '', '', '', '']}
        defaultRating={rate}
        isDisabled={true}
        size={35}
        reviewColor={Color.second}
        selectedColor={Color.second}
        starStyle={{ marginLeft: Style.PADDING_LESS8, marginRight: Style.PADDING_LESS8 }}
      />
    )
  }
  return (<View/>)

}


const styles = StyleSheet.create({
  container: {
    margin: Style.PADDING_LESS5,
    marginLeft: Style.PADDING,
    marginRight: Style.PADDING,
  },
});

export default RatingHomeServiceComponent;
