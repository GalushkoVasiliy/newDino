import React from 'react';
import {
  FlatList,
  Image,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import { connect } from 'react-redux';
import { getPublitasBrochuresApi, setBrochureState } from '../BrochureActions';
import { DinoSpacer, DinoText, Loading } from '../../../components';
import { Style } from '../../../resources/styles';
import Color from '../../../resources/values/Color';

const BrochureItem = ({ imageSrc, title, onPressItem = () => {} }) => {
  return (
    <View style={styles.brochureItemContainer}>
      <TouchableOpacity onPress={onPressItem}>
        <Image
          style={{
            width: Style.DEVICE_WIDTH / 2.2,
            height: Style.DEVICE_HEIGHT / 3,
          }}
          source={{
            uri: imageSrc,
          }}
        />
      </TouchableOpacity>
      <DinoSpacer />
      <DinoText color={Color.primary} fontWeight="600">
        {title}
      </DinoText>
    </View>
  );
};

export const PublitasBrochureContainer = props => {
  const {
    publitasBrouchures,
    isLoadingPublitasBrochures,
    error,
    setBrochureState: setBrochureView,
  } = props;

  React.useEffect(() => {
    console.log('=== PublitasBrochureContainer useEffect DEBUG ===');
    console.log('Calling getPublitasBrochuresApi...');
    props.getPublitasBrochuresApi();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  console.log('=== PublitasBrochureContainer render DEBUG ===');
  console.log('isLoadingPublitasBrochures:', isLoadingPublitasBrochures);
  console.log('error:', error);
  console.log('publitasBrouchures:', publitasBrouchures);

  if (isLoadingPublitasBrochures) {
    console.log('Showing loading...');
    return <Loading />;
  }

  if (error?.message) {
    console.log('Showing error:', error.message);
    return (
      <View style={styles.errorContainer}>
        <DinoText center size="h4" color={Color.primary}>
          {error?.message}
        </DinoText>
      </View>
    );
  }

  console.log('publitasBrouchures.brochures length:', publitasBrouchures?.brochures?.length);
  console.log('publitasBrouchures.brochures:', publitasBrouchures?.brochures);

  return publitasBrouchures?.brochures?.length ? (
    <View
      style={[
        styles.brochuresContainer,
        publitasBrouchures?.brochures?.length > 1 && styles.brochuresMargin,
      ]}>
      {console.log('Rendering FlatList with brochures')}
      <FlatList
        contentContainerStyle={[
          styles.listContainer,
          publitasBrouchures?.brochures?.length === 1 && styles.listAlignment,
        ]}
        data={publitasBrouchures?.brochures}
        renderItem={({ item }) => (
          <BrochureItem
            onPressItem={() =>
              setBrochureView({
                prop: 'currentPublitasBrochure',
                value: { view: item?.public_url, title: item?.title },
              })
            }
            title={item?.title}
            imageSrc={item?.cover_url}
          />
        )}
      />
    </View>
  ) : (
    <View>
      {console.log('No brochures found, rendering empty view')}
    </View>
  );
};

const styles = StyleSheet.create({
  brochuresContainer: {
    flex: 1,
  },
  brochuresMargin: {
    marginTop: Style.PADDING1,
  },
  brochureItemContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Style.PADDING1,
  },
  listContainer: {
    flexGrow: 1,
  },
  listAlignment: {
    alignItems: 'center',
  },
  errorContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

const mapStateToProps = ({ BrochureReducer }) => {
  const { publitasBrouchures, isLoadingPublitasBrochures, error } =
    BrochureReducer;
  
  console.log('=== PublitasBrochureContainer mapStateToProps DEBUG ===');
  console.log('BrochureReducer:', BrochureReducer);
  console.log('Extracted values:', {
    publitasBrouchures,
    isLoadingPublitasBrochures,
    error,
  });
  
  return {
    publitasBrouchures,
    isLoadingPublitasBrochures,
    error,
  };
};

const mapDispatchToProps = { getPublitasBrochuresApi, setBrochureState };

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(PublitasBrochureContainer);
