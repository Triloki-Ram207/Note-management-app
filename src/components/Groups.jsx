import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import "../cssFile/groups.css";
import { useNavigate } from "react-router-dom";
import { useLocation } from "react-router-dom";
import { useDispatch } from "react-redux";
import {
  setCurrentGp,
  setHandleScreen,
  setModal,
} from "../stateManagement/slices";
import { RiDeleteBin2Line } from "react-icons/ri";
import { deleteGrp } from "../stateManagement/slices";
import { BiSolidEditAlt } from "react-icons/bi";
import { setEdit } from "../stateManagement/slices";
import ConfirmationModal from "./ConfirmationModal";
import toast from "react-hot-toast";
import { useCallback } from "react";
import capitalizeFirstLetter from "../utils/capitalizeFirstLetter";
import { avatar } from "../utils/avatar";

function Groups() {
  const { groupData, currentGp } = useSelector((state) => state.notes);
  const [modalData, setModalData] = useState(null);
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleClick =
    (group) => {
      dispatch(setHandleScreen(true));
      navigate(`/group/${group.groupName}`);
      dispatch(setCurrentGp(group));
    };

  const handleEdit =() => {
    dispatch(setEdit(true));
    dispatch(setModal(true));
  };

  const handleDelete =
    (group) => {
      setModalData({
        text1: "Are you sure you want to delete this group?",
        text2: "This action cannot be undone.",
        btn1: "Cancel",
        btn2: "Delete",
        handler: async () => {
          dispatch(deleteGrp(group.groupName));
          setModalData(null);
          toast.success("Group deleted successfully");
        },
      });
    };

  useEffect(() => {
    const currentPath = location.pathname.split("/").at(-1);
    if (groupData.length > 0 && currentGp.groupName !== currentPath) {
      navigate(`/group/${currentGp.groupName}`);
    }
  }, [groupData.length,location.pathname]);

  if (!groupData) {
    navigate("/");
  }

  const [loading, setLoading] = useState(true);

useEffect(() => {
  if (groupData) {
    setLoading(false);
  }
}, [groupData]);


  return (
    <>
      <div className="group-container">
       {loading ? (
    <div className="spinner-container">
      <div className="spinner" />
      <p>Loading groups...</p>
    </div>
  ) : groupData.length === 0 ? (
    <p>No groups have been created yet...</p>
  ) : (
          <div className="group-items">
            {groupData.map((group) => {
              return (
                <div
                  onClick={() => {
                    handleClick(group);
                  }}
                  className={`sidebar-group-item ${
                    group.groupName === currentGp.groupName ? "selected" : ""
                  }`}
                  key={group.groupName}
                >
                  <img
                    style={{ width: "58.9px", height: "58.9px" }}
                    src={avatar(group)}
                    alt="group-img"
                  />
                  <p>
                    {group.groupName
                      .split(" ")
                      .map((word) => capitalizeFirstLetter(word))
                      .join(" ")}
                  </p>
                  <BiSolidEditAlt
                    onClick={handleEdit}
                    className="delete-btn btn-color"
                    fontSize={24}
                  />

                  <RiDeleteBin2Line
                    className="delete-btn"
                    onClick={() => {
                      handleDelete(group);
                    }}
                    fontSize={24}
                  />
                </div>
              );
            })}
          </div>
        )}
      </div>
      {modalData && (
        <ConfirmationModal modalData={modalData} setModalData={setModalData} />
      )}
    </>
  );
}

export default Groups;
