// Core
import React, { useEffect } from "react";
import { Route, Routes, useNavigate, Navigate, useLocation }from"react-router-dom";

// Redux
import { useSelector, useDispatch } from "react-redux";
import { setCurrentNote, setEditNoteStatus } from "./stateManagement/slices";

// Components
import Home from "./pages/Home";
import HomeImg from "./components/HomeImg";
import Notes from "./components/Notes";

// Styles
import "./App.css";

function App() {
   const location = useLocation();
   const {groupData}=useSelector((state)=>state.notes);
   const navigate=useNavigate();
   const dispatch=useDispatch();

const isGroupDataEmpty = groupData.length === 0;

useEffect(() => {
  if (isGroupDataEmpty) {
    dispatch(setCurrentNote(null));
    dispatch(setEditNoteStatus(false));
  }

     if (isGroupDataEmpty && location.pathname !== "/") {
        navigate("/");
}
}, [isGroupDataEmpty,navigate,dispatch,location]);

  return (
      <Routes>
        <Route path="/" element={<Home />}>
          <Route index element={<HomeImg />} />
          <Route path="group/:groupName" element={<Notes />} />
        </Route>
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
  );
}

export default App;
