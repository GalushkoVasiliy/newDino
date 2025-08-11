import React from 'react';
import {
  Text,
  TouchableOpacity
} from 'react-native';


const Button = (props) => {
  const {
    title,
    color,
    backgroundColor,
    borderRadius,
    borderColor,
    width,
    height,
    onPress,
    disabled
  } = props;

  const { buttonStyle, textStyle } = styles;

  return (
    <TouchableOpacity
      // activeOpacity={ disabled ? 0.5 : 1.0 }
      disabled={ disabled }
      onPress={ onPress }
      style={
        [buttonStyle,
          { width,
            height,
            opacity: disabled ? 0.6 : 1,
            backgroundColor: backgroundColor || '#bebebe', borderColor: borderColor || '#ffffff', borderRadius : borderRadius || 0 }
        ] } >
      <Text style={ [textStyle, { color: color || '#007aff' }] } >
        { title }
      </Text>
    </TouchableOpacity>
  );
};



const styles = {
  textStyle: {
    alignSelf: 'center',
    fontSize: 16,
    fontWeight: '600',
    paddingTop: 10,
    paddingBottom: 10,
    textAlign:'center'
  },
  buttonStyle: {
    backgroundColor: '#fff',
    borderRadius: 0,
    borderWidth: 1,
    borderColor: '#007aff',
    marginLeft: 5,
    marginRight: 5,
    alignItems: 'center',
    justifyContent: 'center',
  }
};

export { Button };
