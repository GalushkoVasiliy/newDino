import React, { Fragment, useRef, useState } from 'react';
import {
  FlatList,
  Modal,
  Platform,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import { Icon } from 'react-native-elements';
import Color from '../resources/values/Color';
import { DinoText } from './DinoText';
import { ButtonSize, Style } from '../resources/styles';
import { strings } from '../resources/locales/i18n';
import { DinoSpacer } from './DinoSpacer';
import { shadowGenerator } from '../utils/shadowGenerator';

export const DinoSelect = ({
  placeholder = '',
  data,
  label = '',
  onSelect = item => console.log(item),
  value,
  error,
  field,
  borderColor = Color.black,
  dropdownHeight = Style.DEVICE_HEIGHT / 4.5,
  textColor = Color.second,
}) => {
  const DropdownButton = useRef();
  const [visible, setVisible] = useState(false);
  const [dropdownTop, setDropdownTop] = useState(0);

  const toggleDropdown = () => {
    visible ? setVisible(false) : openDropdown();
  };

  const openDropdown = () => {
    DropdownButton.current.measure((_fx, _fy, _w, h, _px, py) => {
      setDropdownTop(py + h - 3.2);
    });
    setVisible(true);
  };

  const onItemPress = async item => {
    onSelect(item);
    setVisible(false);
  };

  const renderItem = ({ item }) => {
    return (
      <TouchableOpacity
        style={[styles.item, item.value === value.value && styles.itemSelected]}
        onPress={() => onItemPress(item)}>
        <DinoText>{item.label}</DinoText>
      </TouchableOpacity>
    );
  };

  const renderDropdown = () => {
    return (
      <Modal visible={visible} transparent animationType="none">
        <TouchableOpacity
          style={styles.overlay}
          onPress={() => setVisible(false)}>
          <View
            style={[
              styles.dropdown,
              { top: dropdownTop, height: dropdownHeight },
            ]}>
            <FlatList
              data={data}
              renderItem={renderItem}
              keyExtractor={(item, index) => index.toString()}
            />
          </View>
        </TouchableOpacity>
      </Modal>
    );
  };

  const selectError = error?.length && error?.find(({ key }) => key === field);

  return (
    <Fragment>
      <DinoText
        size={'small'}
        color={selectError ? Color.redError : Color.black}>
        {label}
      </DinoText>
      <DinoSpacer size={0.5} />
      <TouchableOpacity
        ref={DropdownButton}
        style={[
          styles.button,
          { borderColor: selectError ? Color.redError : borderColor },
        ]}
        onPress={toggleDropdown}>
        {renderDropdown()}
        <DinoText
          color={selectError ? Color.redError : textColor}
          fontWeight="400"
          styles={styles.buttonText}>
          {value?.label || placeholder}
        </DinoText>
        <Icon
          style={styles.icon}
          type="font-awesome"
          name="chevron-down"
          color={selectError ? Color.redError : Color.primary}
          size={20}
        />
      </TouchableOpacity>
      {selectError && (
        <Fragment>
          <DinoSpacer size={0.5} />
          <DinoText size="small" color={Color.redError}>
            {selectError?.value || strings('error.form.noOptionSelected')}
          </DinoText>
        </Fragment>
      )}
    </Fragment>
  );
};

const shadowForSelector = shadowGenerator({
  platform: Platform.OS,
  xOffset: -2,
  yOffset: 4,
  shadowColorIos: '#171717',
  shadowOpacity: 0.2,
  shadowRadius: 3,
  elevation: 4,
  shadowColorAndroid: '#171717',
});

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Color.white,
    height: ButtonSize.BUTTON_65,
    width: '100%',
    paddingHorizontal: 10,
    zIndex: 1,
    borderRadius: 5,
    borderWidth: 1,
  },
  buttonText: {
    flex: 1,
    marginLeft: Style.UNIT * 0.75,
  },
  icon: {
    marginRight: 10,
  },
  dropdown: {
    position: 'absolute',
    backgroundColor: '#fff',
    width: '90%',
    left: '5%',
    paddingVertical: 10,
    borderColor: Color.black,
    borderWidth: 1,
    borderBottomLeftRadius: 5,
    borderBottomRightRadius: 5,
    ...shadowForSelector,
  },
  overlay: {
    width: '100%',
    height: '100%',
  },
  item: {
    paddingHorizontal: 10,
    paddingVertical: 20,
    marginHorizontal: 10,
  },
  itemSelected: {
    backgroundColor: Color.lightGreenRaffle,
    borderRadius: 5,
  },
});
