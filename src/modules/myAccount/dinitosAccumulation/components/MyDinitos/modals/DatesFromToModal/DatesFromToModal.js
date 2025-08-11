import React from 'react';
import { View } from 'react-native';
import {
  DinoButton,
  DinoSpacer,
  TextInputLayoutDatePickerItem,
} from 'components';
import Color from 'resources/values/Color';
import { styles } from 'modules/myAccount/dinitosAccumulation/styles';
import { strings } from 'resources/locales/i18n';
import { CleandAndWipeButtons } from './CleandAndWipeButtons';

export const DatesFromToModal = ({
  setDataState,
  startDateValue,
  endDateValue,
  isFilteredByDate,
  onClose = () => {},
  onApplyFilter = () => {},
  onWipeFilter = () => {},
  onClearDateValues = () => {},
}) => {
  return (
    <View style={styles.datesFilterContainer}>
      <View style={styles.datesInputValuesContainer}>
        <View style={styles.datesInputContainer}>
          <TextInputLayoutDatePickerItem
            label={`${strings(
              'dinitosAccumulation.filters.placeholders.fromDate',
            )} *`}
            value={startDateValue}
            field={'startDateFilter'}
            onValueChange={setDataState}
            colorBorderLine={Color.primary}
            containerStyles={styles.datesInputWidth}
            hasMaxDate={false}
            showIcon
          />

          <TextInputLayoutDatePickerItem
            label={`${strings(
              'dinitosAccumulation.filters.placeholders.toDate',
            )} *`}
            value={endDateValue}
            field={'endDateFilter'}
            onValueChange={setDataState}
            colorBorderLine={Color.primary}
            containerStyles={styles.datesInputWidth}
            hasMaxDate={false}
            showIcon
          />
        </View>
        <DinoSpacer />
        <CleandAndWipeButtons
          endDateValue={endDateValue}
          startDateValue={startDateValue}
          onWipeFilter={() => {
            onWipeFilter();
            onClose();
          }}
          onClearValues={onClearDateValues}
          isFilteredByDate={isFilteredByDate}
        />
      </View>

      <View style={styles.datesFilterButtonContainer}>
        <DinoButton
          disabled={!startDateValue || !endDateValue}
          buttonText={'Continuar'}
          type="outlined"
          onPress={() => {
            onApplyFilter();
            onClose();
          }}
        />
      </View>
    </View>
  );
};
