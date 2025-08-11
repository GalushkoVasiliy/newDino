import React from 'react';
import { DinoModal, FullScreenModalHeader, ScreenContainer } from 'components';
import { CloseIcon } from 'resources/assets/iconComponents';
import { Style } from 'resources/styles';

export const ModalContainer = ({
  children,
  isModalOpen,
  onClose,
  modalTitle = '',
}) => {
  return (
    <DinoModal
      presentationStyle={'pageSheet'}
      fullScreenModal
      isModalOpen={isModalOpen}
      onClose={onClose}>
      <ScreenContainer paddingTop={Style.PADDING_LESS4}>
        <FullScreenModalHeader
          headerTitle={modalTitle}
          action={onClose}
          icon={<CloseIcon />}
        />
        {children}
      </ScreenContainer>
    </DinoModal>
  );
};
