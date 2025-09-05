import { StyleSheet } from 'react-native';
import { Style } from './Style';
import Color from '../values/Color';

const ButtonSize = Object.freeze({
  BUTTON_50: 50,
  BUTTON_60: 60,
  BUTTON_65: 65,
});

const CheckBoxSize = Object.freeze({
  CHECKBOX_30: 30,
});

const InputSize = Object.freeze({
  INPUT_20: 20,
  INPUT_40: 40,
  INPUT_50: 50,
  INPUT_150: 150,
  INPUT_LAYOUT_ERROR: 20,
  INPUT_LAYOUT_MARGIN: ButtonSize.BUTTON_65 / 6,
  INPUT_LAYOUT_TEXT: ButtonSize.BUTTON_65 / 3,
  INPUT_LAYOUT_TEXT_SIMPLE: ButtonSize.BUTTON_60,
  INPUT_LAYOUT_MARGIN_SIMPLE: ButtonSize.BUTTON_60 / 7,
});

const PickerSize = Object.freeze({
  PICKER_50: 50,
  PICKER_65: 65,
});

const SizeType = Object.freeze({
  BORDER_RADIUS: 5,
});

const DatePickerStyle = {
  // dateIcon: {
  // },
  dateInput: {
    height: '100%',
    alignItems: 'flex-start',
    borderWidth: 0,
    borderColor: Color.white, //Color.grayInputBorder,
    borderRadius: 0, //borderRadius,
    borderBottomColor: Color.white, //Color.grayInputBorder,
    paddingLeft: 10,
    paddingRight: 10,
  },
  btnTextConfirm: {
    color: Color.second,
    fontSize: Style.FONT_SIZE_TITLE,
  },
  btnTextCancel: {
    color: Color.red,
    fontSize: Style.FONT_SIZE_TITLE,
  },
  dateText: {
    fontSize: Style.FONT_SIZE,
    color: Color.second,
    textAlign: 'left',
    fontFamily: Style.FONT_FAMILY,
  },
  dateTouchBody: {
    flex: 1,
    width: '100%',
  },
  placeholderText: {
    fontFamily: Style.FONT_FAMILY,
    fontSize: Style.FONT_SIZE,
    color: Color.gray,
  },
  datePicker: {
    justifyContent: 'center',
  },
};

const Forms = StyleSheet.create({
  checkBox: {
    width: CheckBoxSize.CHECKBOX_30,
    padding: 0,
    marginTop: 0,
    marginBottom: 0,
    marginLeft: 0,
    marginRight: 5,
    borderWidth: 0,
    backgroundColor: 'transparent',
  },
  checkBoxContainer: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
    marginTop: 15,
  },
  checkBoxLinkContainer: {
    flex: 1,
  },
  checkBoxNormalText: {
    color: Color.primaryText,
  },
  checkBoxText: {
    flex: 1,
    color: Color.second,
    fontSize: Style.FONT_SIZE_SMALL,
    alignSelf: 'flex-start',
    fontWeight: 'normal',
    textDecorationLine: 'none',
  },
  datePickerContainer: {
    width: '100%',
    height: ButtonSize.BUTTON_65,
    // marginTop: 15
  },
  containerForm: {
    flex: 1,
    // width: Style.DEVICE_WIDTH,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    backgroundColor: Color.white,
  },
  error: {
    marginTop: Style.PADDING,
    marginBottom: 5,
    textAlign: 'center',
    color: Color.red,
  },
  forgotPasswordContainer: {
    width: '100%',
    height: 35,
    marginTop: Style.PADDING,
    justifyContent: 'center',
    alignItems: 'center',
  },
  forgotPasswordText: {
    flex: 1,
    height: Style.FONT_SIZE,
    fontSize: Style.FONT_SIZE,
    textAlign: 'right',
    fontWeight: '800',
    color: Color.primary,
    textDecorationLine: 'none',
  },
  forgotPasswordTextLoading: {
    flex: 1,
    height: Style.FONT_SIZE,
    fontSize: Style.FONT_SIZE,
    textAlign: 'right',
    fontWeight: '800',
    color: Color.graySearch,
    textDecorationLine: 'none',
  },
  formLabelContainer: {
    width: '100%',
    marginTop: Style.PADDING_LESS5,
  },
  formLabel: {
    fontSize: Style.FONT_SIZE_TITLE,
    color: Color.gray,
    fontWeight: 'normal',
    alignSelf: 'flex-start',
    marginLeft: 0,
  },
  input: {
    width: '100%',
    height: ButtonSize.BUTTON_65,
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Color.grayInputBorder,
    borderRadius: SizeType.BORDER_RADIUS,
    borderBottomColor: Color.grayInputBorder,
    paddingLeft: 10,
    paddingRight: 10,
    marginTop: 15,
  },
  inputArea: {
    height: InputSize.INPUT_150,
  },
  inputControl: {
    width: '100%',
    height: InputSize.INPUT_50,
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Color.grayInputBorder,
    borderRadius: SizeType.BORDER_RADIUS,
    borderBottomColor: Color.grayInputBorder,
    paddingLeft: 10,
    paddingRight: 10,
    marginTop: 15,
  },
  inputGreenBorder: {
    borderWidth: 2,
    borderColor: Color.primary,
    borderBottomColor: Color.primary,
  },
  inputLayout: {
    width: '100%',
    height: ButtonSize.BUTTON_65,
  },
  inputLayoutError: {
    flex: 1,
    width: '90%',
    // height: InputSize.INPUT_LAYOUT_ERROR,
    justifyContent: 'center',
    alignItems: 'flex-end',
    marginBottom: -16,
  },

  inputLayoutErrorSimple: {
    flex: 1,
    width: '100%',
    // height: InputSize.INPUT_LAYOUT_ERROR,
    justifyContent: 'center',
    alignItems: 'flex-end',
    marginBottom: -16,
  },

  inputLayoutLabel: {
    fontSize: Style.FONT_SIZE_SMALL,
  },
  inputLayoutText: {
    height: InputSize.INPUT_LAYOUT_TEXT,
    marginBottom: InputSize.INPUT_LAYOUT_MARGIN,
    marginTop: InputSize.INPUT_LAYOUT_MARGIN,
    fontSize: Style.FONT_SIZE,
    color: Color.second,
  },
  inputLayoutTextSimple: {
    height: ButtonSize.BUTTON_65,
    borderWidth: 1,
    borderColor: Color.black,
    borderRadius: 5,
    width: '100%',
    paddingHorizontal: Style.PADDING,
    marginBottom: InputSize.INPUT_LAYOUT_MARGIN_SIMPLE,
    fontSize: Style.FONT_SIZE,
    color: Color.second,
  },
  inputLayoutTextErrorSimple: {
    fontSize: 14,
    color: Color.redError,
  },
  inputLayoutTextError: {
    height: '100%',
    overflow: 'hidden',
    fontSize: 10,
    color: Color.white,
    borderRadius: 5,
    backgroundColor: Color.redError,
    paddingTop: 2,
    paddingBottom: 2,
    paddingLeft: 10,
    paddingRight: 10,
  },
  inputPicker: {
    width: 100,
    height: ButtonSize.BUTTON_65,
    color: Color.primaryText,
    textAlign: 'left',
    fontSize: Style.FONT_SIZE_SMALL,
    paddingLeft: 10,
  },
  inputText: {
    width: '100%',
    color: Color.primaryText,
    fontSize: Style.FONT_SIZE,
  },
  inputTextArea: {
    height: '100%',
    textAlignVertical: 'top',
  },
  paddingAround: {
    padding: Style.PADDING,
  },
  pickerContainer: {
    width: '100%',
    height: ButtonSize.BUTTON_65,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 15,
    // borderWidth: 1,
    borderColor: Color.grayInputBorder,
    borderRadius: SizeType.BORDER_RADIUS,
  },
  pickerOptionSelectorContainer: {
    width: '100%',
    height: InputSize.INPUT_50,
    justifyContent: 'center',
    // borderWidth: 1,
    // borderColor: Color.grayInputBorder,
    // borderRadius: SizeType.BORDER_RADIUS,
    // borderBottomColor: Color.grayInputBorder,
  },
  pickerIconSelector: {
    flex: 1,
    width: PickerSize.PICKER_65 - 8,
    height: PickerSize.PICKER_65 - 8,
    position: 'absolute',
    top: 3,
    right: 3,
    bottom: 0,
    backgroundColor: 'white',
    lineHeight: PickerSize.PICKER_65 - 8,
    fontSize: PickerSize.PICKER_65 / 4,
    textAlign: 'center',
  },
  pickerImageSelector: {
    flex: 1,
    width: PickerSize.PICKER_65 - 8,
    height: PickerSize.PICKER_65 - 8,
    position: 'absolute',
    top: 3,
    right: 3,
    bottom: 0,
    backgroundColor: 'white',
    tintColor: Color.second,
    // lineHeight: pickerSize - 8,
    // fontSize: pickerSize / 4,
    // textAlign: 'center',
  },
  picker: {
    width: '100%',
    height: '100%',
    backgroundColor: Color.white,
    borderRadius: SizeType.BORDER_RADIUS,
  },
  viewEyesPasswordSimple: {
    flex: 1,
    position: 'absolute',
    width: 65,
    top: 46,
    bottom: 0,
    right: 0,
    alignItems: 'center',
  },
  viewEyesPassword: {
    flex: 1,
    position: 'absolute',
    width: 50,
    top: 15,
    bottom: 0,
    right: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
  viewEyesPasswordImage: {
    tintColor: Color.primary,
    width: 24,
    height: 24,
    resizeMode: 'contain',
  },
  width11: {
    width: Style.DEVICE_WIDTH / 1.1,
  },
  width12: {
    width: Style.DEVICE_WIDTH / 1.2,
  },
  width15: {
    width: Style.DEVICE_WIDTH / 1.5,
  },
  width2: {
    width: Style.DEVICE_WIDTH / 2,
  },
  widthFull: {
    width: '100%',
  },
});

const Search = StyleSheet.create({
  containerSearch: {
    height: Style.NAV_BAR_HEIGHT,
    backgroundColor: Color.white,
    borderTopWidth: 0,
    borderBottomWidth: 0,
  },
  inputSearch: {
    backgroundColor: Color.white,
    borderRadius: 0,
  },
  iconSearch: {
    color: Color.second,
  },
  iconDelete: {
    color: Color.red,
  },
});

export {
  DatePickerStyle,
  Forms,
  Search,
  ButtonSize,
  CheckBoxSize,
  InputSize,
  PickerSize,
  SizeType,
};
