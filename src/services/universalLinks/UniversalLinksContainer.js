import React, { Component } from 'react';
import {
  View
} from 'react-native';
import { connect } from 'react-redux';
//Actions
import {getUniversalLink} from './UniversalLinksActions';

//Resources
import Routing from '../../Routing';

class UniversalLinksContainer extends Component {

  componentDidMount() {
    const {url } = this.props;
    this.props.getUniversalLink(url);
    Routing.pop();
  }

  render () {
    return (
      <View/>
    );
  }
}

const mapStateToPropsAction = {
  getUniversalLink
};

export default connect(null, mapStateToPropsAction)(UniversalLinksContainer);
