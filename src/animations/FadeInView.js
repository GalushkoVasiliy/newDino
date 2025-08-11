import React from 'react';
import {
  Animated, Text
} from 'react-native';

class FadeInView extends React.Component {
  state = {
    fadeAnim: new Animated.Value(0),  // Initial value for opacity: 0
  };

  componentDidMount() {
    const { duration } = this.props;

    Animated.timing(                  // Animate over time
      this.state.fadeAnim,            // The animated value to drive
      {
        toValue: 1,                   // Animate to opacity: 1 (opaque)
        duration: duration,           // Make it take a while in milliseconds
      }
    ).start();                        // Starts the animation
  }

  render() {
    let { fadeAnim } = this.state;

    return (
      <Animated.View                 // Special animatable View
        style={ [{
          /*...this.props.style, */
          opacity: fadeAnim,         // Bind opacity to animated value
        },
          this.props?.style
        ]}
      >
        {this.props.children}
      </Animated.View>
    );
  }
}

export { FadeInView };