import React from "react";
import { formateDate, formateTime } from "../utils/formateDateAndTime";
import "../cssFile/showNotes.css";
import { FiDelete } from "react-icons/fi";
import { useDispatch } from "react-redux";
import {
  deleteNote,
  setCurrentNote,
  setEditNoteStatus,
} from "../stateManagement/slices";
import { FaRegEdit } from "react-icons/fa";
import { useState } from "react";
import ConfirmationModal from "./ConfirmationModal";
import toast from "react-hot-toast";

function ShowNotes({ selectedGp }) {
  const dispatch = useDispatch();
  const [modalData, setModalData] = useState(null);

  function handleDelete(index) {
    setModalData({
      text1: "Are you sure, you want to delete this note?",
      text2: "This action cannot be undone.",
      btn1: "Cancel",
      btn2: "Delete",
      handler: async () => {
        dispatch(deleteNote({ selectedGp, index }));
        setModalData(null);
        toast.success("Note deleted successfully");
      },
    });
  }
  function handleEdit(index) {
    dispatch(setEditNoteStatus(true));
    dispatch(setCurrentNote(index));
  }

  return (
    <div className="display-notes-container">
      {selectedGp.notes && selectedGp.notes.length > 0 ? (
        selectedGp.notes.map((note, index) => {
          const [date, time] = note.createdAt.split(",");
          return (
            <div className="note-container" key={index}>
              <p>{note.text}</p>
              <div className="date-container">
                <p>{formateDate(date)}</p>
                <div className="dot">●</div>
                <p>{formateTime(time)}</p>

                <FaRegEdit
                  fontSize={20}
                  className="note-edit-btn"
                  onClick={() => {
                    handleEdit(index);
                  }}
                />
                <FiDelete
                  className="note-del-btn"
                  onClick={() => {
                    handleDelete(index);
                  }}
                  fontSize={20}
                />
              </div>
            </div>
          );
        })
      ) : (
        <p className="no-notes">No notes have been added yet</p>
      )}
      {modalData && (
        <ConfirmationModal modalData={modalData} setModalData={setModalData} />
      )}
    </div>
  );
}

export default ShowNotes;
