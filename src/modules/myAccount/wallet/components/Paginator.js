import React from "react";
import { FlatList, Platform, StyleSheet, Text, TouchableOpacity, View } from "react-native";

// Resources
import { Style } from 'resources/styles';
import Color from 'resources/values/Color';

class Paginator extends React.Component {



  constructor(props) {
    super(props);
    this.index = 0;
  }

  isLegitIndex(index, length) {
    if (index < 0 || index >= length) return false;
    return true;
  }

  getItemLayout = (data, index) => {
    const widthBanner = Style.DEVICE_WIDTH * .9;
    const widthScreen = Style.DEVICE_WIDTH;

    return {
      length: widthBanner,
      offset: widthScreen * index,
      index
    };
  }

  onViewableItemsChanged = async ({ viewableItems, changed }) => {
    let cardCurrentNumberShowing = viewableItems.filter(item => item.key !== changed[0].key).map(item => item.item.number)[0]

    if (this.index === 0 && changed[0].key === "0") { //
      cardCurrentNumberShowing = changed[0].item.number;
    }
    await this.props.getCardTransactions(cardCurrentNumberShowing)
    this.props.setCurrentCardShowing(cardCurrentNumberShowing)
  }

  pagination = (velocity) => {
    let nextIndex;
    if (Platform.OS === "ios")
      nextIndex = velocity > 0 ? this.index + 1 : this.index - 1;
    else
      nextIndex = velocity < 0 ? this.index + 1 : this.index - 1;
    if (this.isLegitIndex(nextIndex, this.props.data.length)) {
      this.index = nextIndex;
    }
    this.flatlist.scrollToIndex({ index: this.index, animated: true });
  }

  scrollToNext = () => {
    const { data } = this.props;
    let nextIndex;

    if (this.index === data.length - 1) {
      nextIndex = 0
    } else {
      nextIndex = this.index + 1
    }
    this.index = nextIndex
    this.flatlist.scrollToIndex({ index: this.index, animated: true });
  }

  scrollToPrevious = () => {
    const { data } = this.props;
    let nextIndex;

    if (this.index === 0) {
      nextIndex = data.length - 1
    } else {
      nextIndex = this.index - 1
    }
    this.index = nextIndex
    this.flatlist.scrollToIndex({ index: this.index, animated: true });
  }

  render() {

    let renderDot = <View/>
    if (this.props.data && this.props.data.length > 1) {
      renderDot = this.props.data.map((item, idx) => {
        const activeClass = idx === this.index ? Color.primary : Color.third
        return (
          <View key={idx} style={{ width: 10, height: 10, borderRadius: 20, marginHorizontal: 5, backgroundColor: activeClass }} />
        )
      })
    }




    return (
      <View style={{ flex: 1 }}>
        <FlatList
          extraData={this.props}
          data={this.props.data}
          renderItem={this.props.renderItem}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={this.props.contentContainerStyle}
          keyExtractor={this.props.keyExtractor}
          ref={ref => (this.flatlist = ref)}
          onScrollEndDrag={e => {
            this.pagination(
              e.nativeEvent.velocity.x
            );
          }}
          getItemLayout={this.getItemLayout}
          onViewableItemsChanged={this.onViewableItemsChanged}
        />
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <View style={{ flex: 1, flexDirection: 'row', justifyContent: 'center', alignItems: 'center' }}>
            {this.props.data.length > 1 ? <TouchableOpacity onPress={() => this.scrollToPrevious()} style={styles.containerSwipeButton}>
              <Text style={[styles.textSwipeButton]}> {'<'} </Text>
            </TouchableOpacity> : <View/>}
            {renderDot}
            {this.props.data.length > 1 ?
              <TouchableOpacity onPress={()=> this.scrollToNext()} style={styles.containerSwipeButton}>
                <Text style={ [styles.textSwipeButton] } > { '>' } </Text>
              </TouchableOpacity> : <View/>}
          </View>

        </View>
      </View>
    );
  }
}

const styles = StyleSheet.create({
  containerSwipeButton: {
    height: 25,
    width: 25,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Color.third,
    borderRadius: 8,
    backgroundColor: Color.third,
    marginHorizontal: Style.PADDING_LESS4
    // marginLeft: Style.PADDING_LESS4
  },
  textSwipeButton: {
    color: Color.white,
    fontWeight: '800',
  }
})

export default Paginator;
