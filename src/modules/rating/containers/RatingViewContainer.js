import React, { Component } from 'react';
import {NativeModules, Platform, ScrollView, StyleSheet, View, } from 'react-native';
import {connect} from 'react-redux';

// Actions
import {
  getItemAllowScore,
  getItemAllowTextAnswer, getItemEmployeeId, getItemEmployeeName,
  getItemImageEmployee,
  getItemQuestion,
  setStateRating,
  setStateRatingArray
} from 'modules/rating/RatingActions';

// Components
import RatingForm from 'modules/rating/components/RatingForm';

// Resources
import {Style} from 'resources/styles';
import {getItemIcon} from '../RatingActions';
import {getRequiredQuestion} from '../managers/RatingManager';


class RatingViewContainer extends Component {

  componentDidMount() {
    if (Platform.OS === 'android') {
      this._forbidScreenshot();
    }
  }

  componentWillUnmount() {
    if (Platform.OS === 'android') {
      this._allowScreenshot();
    }
  }

  render() {
    return (
      <ScrollView>
        <View style={styles.container}>
          {this.renderForm()}
        </View>
      </ScrollView>
    );
  }

  renderForm() {
    const { checkBoxRate, comments, dataRatingScores, page, question, error, isLoading, imagesBaseHost } = this.props;
    const allowComments = getItemAllowTextAnswer(question);
    const allowScore    = getItemAllowScore(question);
    const employeeId    = getItemEmployeeId(question);
    const employeeName  = getItemEmployeeName(question);
    const icon          = getItemIcon(question);
    const image         = getItemImageEmployee(question);
    const title         = getItemQuestion(question);
    const requiredQuestion = getRequiredQuestion(question);
    const checkBoxValue = checkBoxRate[page];
    const commentsValue = comments[page];

    return (
      <View style={styles.containerForm}>
        <RatingForm
          checkBoxRate={checkBoxValue}
          comments={commentsValue}
          icon={icon}
          image={image}
          imagesBaseHost={imagesBaseHost}
          dataOptions={dataRatingScores}
          employeeId={employeeId}
          employeeName={employeeName}
          title={title}
          error={error}
          allowScore={allowScore}
          allowComments={allowComments}
          loading={isLoading}
          requiredQuestion={requiredQuestion}
          onValueChange={this._handleValueChange}
        />
      </View>
    )
  }

  /** PRIVATE METHODS **/
  _allowScreenshot = async () => {
    try {
      const result = await NativeModules.PreventScreenshotModule.allow();
    } catch (e) {
      console.log(e);
    }
  }

  _handleValueChange = (prop, value) => {
    // Update values into array fields
    if (prop === 'checkBoxRate' || prop === 'comments') {
      const { page } = this.props;
      this.props.setStateRatingArray({ prop, value, page });
      return;
    }

    this.props.setStateRating({ prop, value });
  };

  _forbidScreenshot = async () => {
    try {
      const result = await NativeModules.PreventScreenshotModule.forbid();
    } catch (e) {
      console.log(e);
    }
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: Style.PADDING
  },
  containerForm: {
    justifyContent: 'center'
  }
});

const mapStateToProps = ({AppReducer, RatingReducer}) => {
  const { dataRatingScores, imagesBaseHost } = AppReducer;
  const { checkBoxRate, comments, dataRating, error, isLoading } = RatingReducer;
  return {
    dataRatingScores, imagesBaseHost,
    checkBoxRate, comments, dataRating, error, isLoading
  };
};

const mapStateToPropsAction = {
  setStateRating,
  setStateRatingArray
};

export default connect(mapStateToProps, mapStateToPropsAction)(RatingViewContainer);
