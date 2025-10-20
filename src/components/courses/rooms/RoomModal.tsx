import React from 'react';
import { Modal } from '@/components/ui/Modal/Modal';
import { RoomForm } from './RoomForm';
import { Room } from '@/types/room';

type RoomModalProps = {
  isOpen: boolean;
  onClose: () => void;
  room?: Room | null;
  onSubmit: (data: any) => void;
};

export function RoomModal({ isOpen, onClose, room, onSubmit }: RoomModalProps) {
  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <Modal.Header>
        {room ? 'Editar Sala' : 'Nueva Sala'}
      </Modal.Header>
      <Modal.Body>
        <RoomForm
          room={room}
          onSubmit={(data) => {
            onSubmit(data);
            onClose();
          }}
          onCancel={onClose}
        />
      </Modal.Body>
    </Modal>
  );
}