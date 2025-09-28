import { useDispatch, useSelector } from "react-redux";
// import { useLocation } from "react-router-dom";
import { useForm } from "react-hook-form";
import "../cssFile/notes.css";
import ShowNotes from "./ShowNotes";
import { IoMdSend } from "react-icons/io";
import { useState } from "react";
import { setNoteData, editNote, setEditNoteStatus } from "../stateManagement/slices";
import { IoMdArrowRoundBack } from "react-icons/io";
import { setHandleScreen } from "../stateManagement/slices";
import { useEffect } from "react";
import toast from "react-hot-toast";
import { useRef } from "react";
import capitalizeFirstLetter from "../utils/capitalizeFirstLetter";
import { avatar } from "../utils/avatar";

function Notes() {
  const { register, handleSubmit, watch, reset,setValue } = useForm();
  const { groupData,currentGp,currentNote,editNoteStatus} = useSelector((state) => state.notes);
  const dispatch = useDispatch();
  const [isTextFieldEmpty, setIsTextFieldEmpty] = useState(true);
  const textValue = watch("text");
  const textareaRef = useRef(null);

  useEffect(() => {
    setIsTextFieldEmpty(textValue?.trim() === "");
  }, [textValue]);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.focus();
    }
  }, [isTextFieldEmpty]);

  function handleSubmitNote(data) {
    if(editNoteStatus){
      let flag=false;
        if(currentGp.notes[currentNote].text!==data.text)
        {
          flag=true;
        }
        if(flag){
          dispatch(editNote({
        groupName: currentGp.groupName,
        note: {
          text: data.text,
          createdAt: new Date().toLocaleString(),
        },
      }))
       toast.success("Note edited successfully");
        }
        else{
          toast.success("No changes made");
        }
        
         dispatch(setEditNoteStatus(false));
         setIsTextFieldEmpty(true);
         reset({ text: "" });
    }else{
        
    if (data.text.trim() === "") {
      toast.error("Text field is required, please enter text");
      return;
    }
    dispatch(
      setNoteData({
        groupName: currentGp.groupName,
        note: {
          text: data.text,
          createdAt: new Date().toLocaleString(),
        },
      })
    );
    toast.success("Text added successfully");
    reset({ text: "" });
    setIsTextFieldEmpty(true);
    }
  }

  function handleBackBtnClick() {
    window.history.back();
    dispatch(setHandleScreen(false));
  }

  function handleKeyDown(e) {
    if (e.key === "Enter" && !e.shiftKey) {
      console.log("Enter");
      e.preventDefault();
      if (!isTextFieldEmpty) {
        handleSubmit(handleSubmitNote)();
      }
    }
  }

  useEffect(() => {
   
     if(editNoteStatus){
      setValue("text",currentGp.notes[currentNote].text);
     }
  },[currentNote,editNoteStatus])

  function handleCanceEditBtn(){
      dispatch(setEditNoteStatus(false));
          setIsTextFieldEmpty(true);
          reset({ text: "" });
  }
  let formattedGroupName="";
  if(groupData.length>0)
  {
   formattedGroupName = currentGp.groupName
  .split(" ")
  .map((word) => capitalizeFirstLetter(word))
  .join(" ");
  }

  return (
    <>
  {
    groupData && groupData.length > 0 &&
  
    <div className="notes-container">
      <div className="my-notes">
        <div className="back-btn" onClick={handleBackBtnClick}>
          <IoMdArrowRoundBack fontSize={34} color={"white"} />
        </div>
        <div className="group-item">
          <img
            className="group-img"
            src={avatar(currentGp)}
            alt="group-img"
          />
          <p>
          {formattedGroupName}
          </p>
        </div>
      </div>

      <ShowNotes selectedGp={currentGp}  />
      <form
        className="text-form-container"
        onSubmit={handleSubmit(handleSubmitNote)}
      >
        <textarea
          ref={textareaRef}
          {...register("text", { required: true })}
          placeholder="Enter your text here..."
          onKeyDown={handleKeyDown}
        />
        {
          editNoteStatus &&
          <button 
          className="cancel-edit-btn"
        onClick={handleCanceEditBtn}
        > cancel edit</button>
        }
        <button
         className="floating-button"
         disabled={isTextFieldEmpty ? true : false} type="submit">
          <IoMdSend
            fontSize={24}
            color={isTextFieldEmpty ? "#ABABAB" : "#001F8B"}
          />
        </button>
      </form>
    </div>
  }
  </>
  );
  
}

export default Notes;
