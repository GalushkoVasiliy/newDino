import React, { Component } from 'react';
import {Dimensions, Platform, SafeAreaView, ScrollView, StyleSheet, View, Image} from 'react-native';
import {Button} from 'react-native-elements';
//Resources
import {Style} from 'resources/styles/Style';
import {Buttons, Texts} from 'resources/styles';
import Color from 'resources/values/Color';
import {localAssets} from '../../../resources/assets/assets';

// Detect screen width and height
const { width, height } = Dimensions.get('window');

class Swiper extends Component {

  // Props for ScrollView component
  static defaultProps = {
    // Arrange screens horizontally
    horizontal: true,
    // Scroll exactly to the next screen, instead of continous scrolling
    pagingEnabled: true,
    // Hide all scroll indicators
    showsHorizontalScrollIndicator: false,
    showsVerticalScrollIndicator: false,
    // Do not bounce when the end is reached
    bounces: false,
    // Do not scroll to top when the status bar is tapped
    scrollsToTop: false,
    // Remove offscreen child views
    removeClippedSubviews: true,
    // Do not adjust content behind nav-, tab- or toolbars automatically
    automaticallyAdjustContentInsets: false,
    // Fisrt is screen is active
    index: 0
  };

  state = this.initState(this.props);

  /**
   * Initialize the state
   */
  initState(props) {

    // if(this.props.showOnboarding) {
    //   console.log("initState");
    // }

    // Get the total number of slides passed as children
    const total = props.children ? props.children.length || 1 : 0,
      // Current index
      index = total > 1 ? Math.min(props.index, total - 1) : 0,
      // Current offset
      offset = width * index;

    const state = {
      total,
      index,
      offset,
      width,
      height,
    };

    // Component internals as a class property,
    // and not state to avoid component re-renders when updated
    this.internals = {
      isScrolling: false,
      offset
    };

    return state;
  }

  /**
   * Scroll begin handler
   * @param {object} e native event
   */
  onScrollBegin = (e) => {
    // Update internal isScrolling state
    this.internals.isScrolling = true;
  };

  /**
   * Scroll end handler
   * @param {object} e native event
   */
  onScrollEnd = (e) => {
    // Update internal isScrolling state
    this.internals.isScrolling = false;

    // Update index
    this.updateIndex(e.nativeEvent.contentOffset
      ? e.nativeEvent.contentOffset.x
      // When scrolled with .scrollTo() on Android there is no contentOffset
      : e.nativeEvent.position * this.state.width
    );
  };

  /*
   * Drag end handler
   * @param {object} e native event
   */
  onScrollEndDrag = (e) => {
    const { contentOffset: { x: newOffset } } = e.nativeEvent,
      { children } = this.props,
      { index } = this.state,
      { offset } = this.internals;

    // Update internal isScrolling state
    // if swiped right on the last slide
    // or left on the first one
    if (offset === newOffset &&
      (index === 0 || index === children.length - 1)) {
      this.internals.isScrolling = false;
    }
  };

  /**
   * Update index after scroll
   * @param {object} offset content offset
   */
  updateIndex = (offset) => {
    const state = this.state,
      diff = offset - this.internals.offset,
      step = state.width;
    let index = state.index;

    // Do nothing if offset didn't change
    if (!diff) {
      return;
    }

    // Make sure index is always an integer
    index = parseInt(index + Math.round(diff / step), 10);

    // Update internal offset
    this.internals.offset = offset;
    // Update index in the state
    this.setState({
      index
    });

    // Return callback with current index when the page is changed
    const { onPageChanged } = this.props;
    if (onPageChanged) {
      return onPageChanged(index);
    }
  };

  /**
   * Swipe one slide forward
   */
  swipe = () => {
    // Ignore if already scrolling or if there is less than 2 slides
    if (this.internals.isScrolling || this.state.total < 2) {
      return;
    }

    const state = this.state,
      diff = this.state.index + 1,
      x = diff * state.width,
      y = 0;

    // Call scrollTo on scrollView component to perform the swipe
    this.scrollView && this.scrollView.scrollTo({ x, y, animated: true });

    // Update internal scroll state
    this.internals.isScrolling = true;

    // Trigger onScrollEnd manually on android
    if (Platform.OS === 'android') {
      setImmediate(() => {
        this.onScrollEnd({
          nativeEvent: {
            position: diff
          }
        });
      });
    }
  };

  renderScrollView = pages => {
    return (
      <ScrollView
        ref={component => { this.scrollView = component; }}
        {...this.props}
        contentContainerStyle={[styles.wrapper]}
        onScrollBeginDrag={this.onScrollBegin}
        onMomentumScrollEnd={this.onScrollEnd}
        onScrollEndDrag={this.onScrollEndDrag}
      >
        {pages && pages.length > 0 && pages.map((page, i) =>
          // Render each slide inside a View
          <View style={[{width: width}, styles.slide]} key={i}>
            {page}
          </View>
        )}
      </ScrollView>
    );
  };

  renderPagination = () => {
    if (this.state.total <= 1) {
      //return null;
    }

    const ActiveDot = <View style={[styles.dot, styles.activeDot]} />,
      Dot = <View style={styles.dot} />;

    let dots = [];

    for (let key = 0; key < this.state.total; key++) {
      dots.push(key === this.state.index
        ? React.cloneElement(ActiveDot, { key })  // Active dot
        : React.cloneElement(Dot, { key })        // Other dots
      );
    }


    return (
      <View style={styles.pagination} pointerEvents="none">
        {dots}
      </View>
    );
  };


  renderButton = () => {
    const lastScreen = this.state.index === this.state.total - 1;
    const { buttonTextDefault, buttonTextFinish, loading, onPressFinish } = this.props;
    const buttonText = lastScreen && buttonTextFinish ? buttonTextFinish : buttonTextDefault;
    const checkLast  = !loading && lastScreen ? onPressFinish : this.swipe;

    return (
      <Button
        title={!loading ? buttonText : ''}
        containerViewStyle={ [Buttons.containerButtonAllWidth, styles.containerButton, {alignItems: 'center'}] }
        buttonStyle={ [Buttons.buttonPrimary, styles.button] }
        textStyle={ [Buttons.buttonText, Texts.textColorWhite, {textAlign: 'center'}] }
        color={Color.white}
        loading={loading}
        onPress={!loading ? checkLast : null}
        // onPress={!loading && lastScreen ? onPressFinish : buttonSwipe}
      />
    );
  };

  /**
   * Render the component
   */
  render = ({ children } = this.props) => {
    return (
      <View style={styles.container}>
        {this.renderScrollView(children)}
        {this.renderPagination()}
        {/*this.renderButton()*/}
      </View>
    );
  }
}

const styles = StyleSheet.create({
  button: {
    marginTop: 0
  },
  // Main container
  container: {
    flex: 1,
    // backgroundColor: 'transparent'
  },
  containerButton: {
    justifyContent: 'center',
    padding: Style.PADDING
  },
  // Slide
  slide: {
    backgroundColor: 'transparent'
  },
  // Pagination indicators
  pagination: {
    flex: 1,
    position: 'absolute',
    bottom: 30,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'flex-end',
    backgroundColor: 'transparent'
  },
  // Pagination dot
  dot: {
    width: Style.PADDING_LESS9,
    height: Style.PADDING_LESS9,
    backgroundColor: 'transparent',
    borderColor: Color.white,
    borderWidth: 1,
    borderRadius: Style.PADDING_LESS7,
    marginLeft: Style.PADDING_LESS5,
    marginRight: Style.PADDING_LESS5,
    marginTop: Style.PADDING_LESS5,
    marginBottom: Style.PADDING2
  },
  // Active dot
  activeDot: {
    backgroundColor: Color.white,
  },
  buttonWrapper: {
    width: '80%',
    padding: 10,
    backgroundColor: Color.primary,
    borderColor: Color.primary,
    borderWidth: 1,
    borderRadius: 5,
    marginLeft: '10%',
    marginRight: '10%'
  },
});

export default Swiper;
