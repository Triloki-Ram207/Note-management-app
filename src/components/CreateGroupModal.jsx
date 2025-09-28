import React, { useCallback, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import {
  editGpName,
  setGroupData,
  setEdit,
  setModal,
} from "../stateManagement/slices";
import "../cssFile/groupModal.css";
import { useSelector } from "react-redux";
import { useEffect } from "react";
import toast from "react-hot-toast";

function CreateGroupModal() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
  } = useForm();
  const dispatch = useDispatch();
  const { groupData, edit, currentGp } = useSelector((state) => state.notes);
  const colors = [
    "#B38BFA",
    "#FF79F2",
    "#43E6FC",
    "#F19576",
    "#0047FF",
    "#6691FF",
  ];
  const [selectedColor, setSelectedColor] = useState(null);
  const [flag, setFlag] = useState(false);
  const modalRef = useRef(null);

  const handleClickOutside = useCallback(
    (event) => {
      if (modalRef.current && !modalRef.current.contains(event.target)) {
        dispatch(setModal(false));
      }
    },
    [dispatch]
  );

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [handleClickOutside]);

  useEffect(() => {
    if (edit) {
      setValue("groupName", currentGp.groupName);
      setSelectedColor(currentGp.color);
    }
  }, [edit]);

  function closeModal(message) {
    toast.success(message);
    dispatch(setModal(false));
    dispatch(setEdit(false));
  }

  async function handleForm(data) {
    if (edit) {
      let flag = false;
      let newGroupName = currentGp.groupName;
      let newColor = currentGp.color;
      if (currentGp.groupName !== data.groupName) {
        newGroupName = data.groupName.trim();
        flag = true;
      }
      if (currentGp.color !== selectedColor) {
        newColor = selectedColor;
        flag = true;
      }
      console.log(newGroupName, newColor);
      if (flag) {
        dispatch(
          editGpName({
            newGroupName,
            newColor,
          })
        );
        closeModal("Group edited successfully");
      } else {
        closeModal("No changes made");
      }
    } else {
      if (!selectedColor) {
        setFlag(true);
        return;
      }

      let groupName = data.groupName.trim();
      const normalizedName = data.groupName.trim().toLowerCase();
      const isDuplicate = groupData.some(
        (group) => group.groupName.toLowerCase() === normalizedName
      );

      if (isDuplicate) {
        toast.error("Group name already exists");
        return;
      }

      dispatch(
        setGroupData({
          groupName: groupName,
          color: selectedColor,
          notes: [],
        })
      );
      toast.success("Group created successfully");
      reset({ groupName: "" }, { color: "" });
      setSelectedColor(null);
      setFlag(false);
      dispatch(setModal(false));
    }
  }

  const handleColor = useCallback((color) => {
    setSelectedColor(color);
  }, []);

  return (
    <div ref={modalRef} className="modal-container">
      <h2 className="modal-title">
        {edit ? "Edit Group" : "Create New group"}
      </h2>
      <form className="form-container" onSubmit={handleSubmit(handleForm)}>
        <div className="group-name-div">
          <label className="label" htmlFor="name">
            Group Name
          </label>
          <input
            className="name-input"
            type="text"
            id="name"
            autoFocus={true}
            placeholder="Enter group name"
            {...register("groupName", { required: true })}
          />
          {errors.groupName && <span>Group name is required</span>}
        </div>
        <div className="color-div-container">
          <label className="label" htmlFor="color">
            Choose color
          </label>
          <div className="all-colors">
            {colors.map((color) => (
              <div className="color-div" key={color}>
                <div
                  className={`colors ${
                    selectedColor === color ? "color-selected" : ""
                  }`}
                  onClick={() => {
                    handleColor(color);
                  }}
                  style={{
                    background: color,
                  }}
                ></div>
              </div>
            ))}
          </div>

          {flag && <span>color is required</span>}
        </div>

        <button className="create-btn" type="submit">
          {edit ? "Edit" : "Create"}
        </button>
      </form>
    </div>
  );
}

export default CreateGroupModal;
