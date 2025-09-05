import React from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Button } from '@rneui/themed';

// Components
import { TextInputLayoutItem } from 'components';

// Resources
import { Buttons, Forms, Style, Texts } from 'resources/styles';
import { strings } from 'resources/locales/i18n';
import Color from 'resources/values/Color';

const RequestInvoiceDniForm = props => {
  const { dni, error, loading, onSubmit, onValueChange } = props;

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView
        contentContainerStyle={{ width: '100%' }}
        keyboardDismissMode={'interactive'}
        keyboardShouldPersistTaps={'handled'}>
        <View style={styles.container}>
          {/* DNI */}
          <TextInputLayoutItem
            placeholder={strings('placeholder.dni')}
            value={dni}
            field={'dni'}
            autoCapitalize={'none'}
            returnKey={'next'}
            error={error}
            onValueChange={onValueChange}
            onPressCurrent={() => (this.dni ? this.dni.focus() : {})}
            onSubmitting={() => onSubmit()}
          />

          {renderError(error)}

          {/* Submit form */}
          <Button
            title={
              !loading ? strings('requestInvoice.textButtonSendInvoice') : ''
            }
            containerViewStyle={[
              Buttons.containerButtonAllWidth,
              { paddingTop: 10 },
            ]}
            buttonStyle={Buttons.buttonPrimary}
            textStyle={[Buttons.buttonText, Texts.textColorWhite, {
              textAlign: 'center',
              width: '100%',
            }]}
            color={Color.white}
            loading={loading}
            loadingStyle={{
              textAlign: 'center',
              width: '100%',
            }}
            onPress={!loading ? onSubmit : null}
          />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const renderError = error => {
  if (error) {
    return <Text style={Forms.error}>{strings('placeholder.formError')}</Text>;
  }
  return <View />;
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginHorizontal: Style.PADDING,
  },
});

export default RequestInvoiceDniForm;
