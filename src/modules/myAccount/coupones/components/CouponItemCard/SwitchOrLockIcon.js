import React from 'react';
import { View, Switch } from 'react-native';
import { Lock } from '../../../../../resources/assets/iconComponents';
import { Style } from '../../../../../resources/styles';

export const SwitchOrLockIcon = ({ isActive, onPressSwitch, active }) => {
  return (
    <View>
      {isActive ? (
        <Switch
          value={active}
          onValueChange={newValue => onPressSwitch(newValue)}
        />
      ) : (
        <Lock width={Style.PADDING1} height={Style.PADDING1} />
      )}
    </View>
  );
};
