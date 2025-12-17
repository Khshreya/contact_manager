"use client";

import { ContactType } from "../_types/contact";
import { FiTrash2 } from "react-icons/fi";
import { deleteContactAction } from "../actions/contact";

type DeleteButtonProps = {
  contact?: ContactType;
};

const DeleteButton = ({ contact }: DeleteButtonProps) => {
  const handleSubmit = (e: React.FormEvent) => {
    if (!confirm("Are you sure you want to delete this contact?")) {
      e.preventDefault();
    }
  };

  return (
    <form action={deleteContactAction} onSubmit={handleSubmit}>
      <input type="hidden" name="id" value={contact?.id} />

      <button
        type="submit"
        className="flex items-center gap-1 text-red-500 hover:text-red-700"
      >
        <FiTrash2 className="text-lg" />
        Delete
      </button>
    </form>
  );
};

export default DeleteButton;
