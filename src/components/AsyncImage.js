import React, { Component } from 'react';
import {
  Image,
  Text,
  View
} from 'react-native';
// Components
import { Loading } from './Loading';

const defaultColor = 'lightgrey';

class AsyncImage extends Component {

  constructor(props: Props) {
    super(props);
    this.state = {
      loaded: false,
      loading: true
    }
  }


  render() {
    const { resizeMode, source, style } = this.props;
    if (!source){
      return(
        this.renderPlaceholder()
      )
    }

    return (
      <View style={style}>
        <View style={{ flex: 1 }}>
          <Loading transparent={true} visible={this.state.loading}/>
        </View>
        <Image
          source={source}
          resizeMode={resizeMode || 'contain'}
          style={[ style, { position: 'absolute' } ]}
          onLoad={this._onLoad}
          onLoadEnd={this._onLoadEnd}
          onError={this._onError}
        />
        { !this.state.loaded && this.state.loading === false && this.renderPlaceholder() }
      </View>
    )
  }

  renderPlaceholder = () => {
    const { placeholderColor, placeholderImage, resizeMode, style, stylesImagePlaceholder  } = this.props;

    // if (!placeholderImage) {
    //   return (
        {/*<View style={[ style, { backgroundColor: placeholderColor || defaultColor, position: 'absolute' } ]} />*/}
      // );
    // }

    return (
      <Image
        style={[ style, stylesImagePlaceholder, { backgroundColor: placeholderColor || defaultColor, position: 'absolute' } ]}
        source={placeholderImage}
        resizeMode={resizeMode || 'contain'}
      />
    );
  };

  /** PRIVATE METHODS **/
  _onError = (e) => {
    const { callBackError } = this.props;

    if (callBackError) {
      callBackError()
    }

    this.setState(() => ({ loading: false }))

  }

  _onLoad = () => {
    // This only exists so the transition can be seen if loaded too quickly.
    // setTimeout(() => {
      this.setState(() => ({ loaded: true }))
    // }, 1000)
  };

  _onLoadEnd = (e) => {
    const { callBackError } = this.props;

    // setTimeout(() => {
      this.setState(() => ({ loading: false }))
    // }, 1000)
  };

}

export { AsyncImage };
