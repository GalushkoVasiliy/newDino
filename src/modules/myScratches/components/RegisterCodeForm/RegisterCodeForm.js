/* eslint-disable react-hooks/exhaustive-deps */
import React, { Fragment, useEffect } from 'react';
import { StyleSheet } from 'react-native';
import { connect } from 'react-redux';
import {
  DinoButton,
  DinoModal,
  DinoSpacer,
  Link,
  TextInputSimple,
} from '../../../../components';
import { strings } from '../../../../resources/locales/i18n';
import Color from '../../../../resources/values/Color';
import {
  apiPostRegisterCode,
  clearError,
  clearRegisterState,
  setCodeForm,
  setError,
} from '../../redux/actions';
import RGPDModal from '../ModalContent/RGPDForm/RGPDModal';
import { WhereIsMyCode } from '../ModalContent/WhereIsMyCode';
import {
  handlePostRegisterResponse,
  registerCodeForRaffleValidation,
} from './utils';

const RegisterCodeForm = props => {
  const {
    codeFromParams,
    formCode,
    error,
    loadingRegister,
    isRgpdModalOpen,
    isPhysicalModalOpen,
    associateToRaffleText,
    scratchImg,
    anniversaryTitle,
    onSuccessRegister,
    goingToCms,
  } = props;

  const openPhysicalCardModal = () => {
    props.setCodeForm({ prop: 'isPhysicalModalOpen', value: true });
  };

  const closePhysicalCardModal = () => {
    props.setCodeForm({ prop: 'isPhysicalModalOpen', value: false });
  };
  // Vars for RPGD form modal
  const openRgpdForm = () => {
    props.setCodeForm({ prop: 'isRgpdModalOpen', value: true });
  };

  const closeRgpdForm = () => {
    props.setCodeForm({ prop: 'isRgpdModalOpen', value: false });
  };

  /* PRIVATE METHODS */
  const _handleRegister = async () => {
    const codeToSend = codeFromParams ?? formCode;
    let formError = null;
    if (!codeFromParams) {
      formError = registerCodeForRaffleValidation({ formCode });
    }

    if (formError) {
      props.setError(formError);
      return;
    }
    const { successResponse, errorResponse } = await props.apiPostRegisterCode(
      codeToSend,
    );
    handlePostRegisterResponse({
      successResponse,
      errorResponse,
      onSuccessRegister,
      openRgpdForm: openRgpdForm,
    });
    return;
  };

  const _handleValueChange = (prop, value) => {
    props.setCodeForm({ prop, value });
  };

  useEffect(() => {
    if (goingToCms && !isRgpdModalOpen) {
      props?.setCodeForm({ prop: 'goingToCms', value: false });
      openRgpdForm();
    }
  }, [goingToCms, isRgpdModalOpen]);

  return (
    <Fragment>
      {!codeFromParams && (
        <Fragment>
          <TextInputSimple
            label={strings('registerCodeForRaffle.input.label')}
            placeholder={strings('registerCodeForRaffle.input.placeholder')}
            value={formCode}
            onValueChange={_handleValueChange}
            field={'formCode'}
            error={error}
          />
          <DinoSpacer />
        </Fragment>
      )}
      <DinoButton
        buttonText={
          associateToRaffleText ||
          strings('registerCodeForRaffle.buttonOptions.registerCode')
        }
        centerText
        onPress={_handleRegister}
        loading={loadingRegister}
      />
      <DinoSpacer size={0.5} />
      {!codeFromParams && (
        <Link
          containerStyle={styles.linkPhysicalScratch}
          textStyle={styles.textLink}
          onPress={openPhysicalCardModal}>
          {strings('registerCodeForRaffle.buttonOptions.whereIsScratch')}
        </Link>
      )}

      {/* Modal for RGPD form if user is no registered yet */}
      <DinoModal
        isModalOpen={isRgpdModalOpen}
        onClose={closeRgpdForm}
        fullScreenModal>
        <RGPDModal onClose={closeRgpdForm} title={anniversaryTitle} />
      </DinoModal>
      {/* Modal for locating code in phisical card */}
      {!codeFromParams && (
        <DinoModal
          isModalOpen={isPhysicalModalOpen}
          onClose={closePhysicalCardModal}
          fullScreenModal>
          <WhereIsMyCode
            scratchImg={scratchImg}
            onClose={closePhysicalCardModal}
          />
        </DinoModal>
      )}
    </Fragment>
  );
};

const styles = StyleSheet.create({
  linkPhysicalScratch: {
    paddingVertical: 10,
  },
  textLink: {
    color: Color.primary,
    textAlign: 'center',
  },
});
const mapStateToProps =
  state =>
  ({ RegisterCodeReducer, AppReducer }) => {
    const {
      formCode,
      error,
      loadingRegister,
      success,
      isRgpdModalOpen,
      isPhysicalModalOpen,
      requestError,
      goingToCms,
    } = RegisterCodeReducer;

    const {
      anniversary2020: {
        image_code_participation,
        title: anniversaryTitle,
        terms_accept: termsAccept,
      },
    } = AppReducer;
    return {
      formCode,
      error,
      loadingRegister,
      success,
      isRgpdModalOpen,
      isPhysicalModalOpen,
      requestError,
      scratchImg: image_code_participation,
      anniversaryTitle,
      termsAccept,
      goingToCms,
    };
  };

const mapStateToPropsAction = {
  apiPostRegisterCode,
  setError,
  clearError,
  clearRegisterState,
  setCodeForm,
};

export default connect(
  mapStateToProps,
  mapStateToPropsAction,
)(RegisterCodeForm);
