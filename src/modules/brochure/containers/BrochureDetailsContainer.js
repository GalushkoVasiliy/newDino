import React, {Component} from 'react';
import {StyleSheet, View} from 'react-native';
import {WebView} from 'react-native-webview';
import {connect} from 'react-redux';

// Components
import {Loading} from 'components';


class BrochureContainer extends Component {

  state = {
    isLoading: false,
  };

  render(){
    const { title, url } = this.props;
    const uri = `https://drive.google.com/viewerng/viewer?embedded=true&url=${url}`;

    return(
      <View style={styles.container}>
        <WebView
          source={{uri}}
          style={styles.containerVewView}
          originWhitelist={['*']}
          startInLoadingState={true}
        />
      </View>
    )
  };
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  containerVewView: {
    flex:1
  }
});

const mapStateToProps = ({ AppReducer }) => {
  const { salesPath, imagesBaseHost } = AppReducer;
  return { salesPath, imagesBaseHost };
};

export default connect(mapStateToProps, null)(BrochureContainer);
