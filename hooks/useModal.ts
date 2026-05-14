import { useState } from 'react';

export interface useModalProps {
  isOpen: boolean;
  openModal: () => void;
  closeModal: () => void;
}

export const useModal = (): useModalProps => {
  const [isOpen, setIsOpen] = useState(false);

  const openModal = (): void => {
    setIsOpen(true);
  };

  const closeModal = (): void => {
    setIsOpen(false);
  };

  return { closeModal, isOpen, openModal };
};
