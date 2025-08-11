import React, { Fragment, useRef, useState } from 'react';
import {
  Dimensions,
  FlatList,
  SafeAreaView,
  StyleSheet,
  View,
} from 'react-native';
import { DinoText } from './DinoText';
import { strings } from '../resources/locales/i18n';

const PaginationByIndex = ({ currentIndex, arrayLength, indicatorName }) => {
  return (
    <View
      style={[
        styles.paginationStyles,
        indicatorName && styles.paginationWithIndicator,
      ]}>
      {indicatorName && <DinoText>{indicatorName} </DinoText>}
      <DinoText>
        {strings('paginator.byIndex', {
          currentIndex: currentIndex,
          arrayLength,
        })}
      </DinoText>
    </View>
  );
};
export const DinoCarousel = ({
  data = [],
  renderItem,
  hasPagination,
  getCurrentIndex = index => {},
  carouselHeigth = 32,
  indicatorName,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const { width } = Dimensions.get('screen');
  const flatListRef = useRef();

  const handleScroll = event => {
    const scrollPosition = event.nativeEvent.contentOffset.x;
    const index = scrollPosition / width;
    setCurrentIndex(Math.round(index));
    getCurrentIndex(Math.round(index));
  };

  const getItemLayout = (_, index) => ({
    length: width,
    offset: width * index,
    index: index,
  });

  return (
    <Fragment>
      <SafeAreaView style={{ height: `${carouselHeigth}%` }}>
        <FlatList
          ref={flatListRef}
          data={data}
          renderItem={({ item }) => renderItem(item)}
          horizontal
          showsHorizontalScrollIndicator={false}
          pagingEnabled
          onScroll={handleScroll}
          keyExtractor={item => item.id}
          getItemLayout={getItemLayout}
        />
      </SafeAreaView>

      {hasPagination && (
        <PaginationByIndex
          currentIndex={currentIndex + 1}
          arrayLength={data.length}
          indicatorName={indicatorName}
        />
      )}
    </Fragment>
  );
};

const styles = StyleSheet.create({
  paginationStyles: {
    width: '100%',
    alignItems: 'center',
    marginTop: '3%',
  },
  paginationWithIndicator: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
});
