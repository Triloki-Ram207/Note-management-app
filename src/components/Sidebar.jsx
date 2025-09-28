import React from "react";
import { FaPlus } from "react-icons/fa6";
import "../cssFile/sidebar.css";
import Groups from "./Groups";
import CreateGroupModal from "./CreateGroupModal";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { setEdit, setModal } from "../stateManagement/slices";

function Sidebar() {
  const dispatch = useDispatch();
  const { modal } = useSelector((state) => state.notes);
  const { handleScreen } = useSelector((state) => state.notes);

  return (
    <div className={`sidebar  ${handleScreen ? "hideSidebar" : ""}`}>
      <p>Pocket Notes</p>
      <Groups />
      <div
        onClick={() => {
          dispatch(setModal(true));
        }}
        className="add-btn"
      >
        <FaPlus
          fontSize={28}
          color="white"
          onClick={() => {
            dispatch(setEdit(false));
          }}
        />
      </div>
      {modal && (
        <div className="modal-overlay">
          <CreateGroupModal setModal={setModal} />
        </div>
      )}
    </div>
  );
}

export default Sidebar;
