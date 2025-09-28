import { createSlice } from "@reduxjs/toolkit";

const getParsedLocalStorage = (key, fallback = null) => {
  try {
    const value = localStorage.getItem(key);
    return value && value !== "undefined" ? JSON.parse(value) : fallback;
  } catch (error) {
    console.warn(`Error parsing localStorage key "${key}":`, error);
    return fallback;
  }
};

const saveToLocalStorage = (key, value) => {
  localStorage.setItem(key, JSON.stringify(value));
};

const initialState = {
  groupData: getParsedLocalStorage("groupData", []),
  handleScreen: false,
  modal: false,
  edit: false,
  editNoteStatus: false,
  currentGp: getParsedLocalStorage("currentGp"),
  currentNote: getParsedLocalStorage("currentNote"),
};
const userSlice = createSlice({
  name: "notes",
  initialState,
  reducers: {
    setGroupData: (state, action) => {
      state.groupData.push(action.payload);
      if (state.groupData.length === 1) {
        state.currentGp = state.groupData[0];
        saveToLocalStorage("currentGp", state.currentGp);
      }
      saveToLocalStorage("groupData", state.groupData);
    },

    setNoteData: (state, action) => {
      const { groupName, note } = action.payload;
      const group = state.groupData.find((g) => g.groupName === groupName);
      if (group) {
        group.notes.push(note);
        state.currentGp = group;
        saveToLocalStorage("groupData", state.groupData);
        saveToLocalStorage("currentGp", group);
      }
    },

    setHandleScreen: (state, action) => {
      state.handleScreen = action.payload;
    },

    deleteGrp: (state, action) => {
      state.groupData = state.groupData.filter(
        (g) => g.groupName !== action.payload
      );
      state.currentGp = state.groupData.at(-1) || null;
      saveToLocalStorage("groupData", state.groupData);
      saveToLocalStorage("currentGp", state.currentGp);
    },

    deleteNote: (state, action) => {
      const { selectedGp, index } = action.payload;
      const group = state.groupData.find(
        (g) => g.groupName === selectedGp.groupName
      );
      if (group) {
        group.notes.splice(index, 1);
        state.currentGp = group;
        saveToLocalStorage("groupData", state.groupData);
        saveToLocalStorage("currentGp", group);
      }
    },

    setModal: (state, action) => {
      state.modal = action.payload;
    },

    editGpName: (state, action) => {
      const { newGroupName, newColor } = action.payload;
      const group = state.groupData.find(
        (g) => g.groupName === state.currentGp?.groupName
      );
      if (group) {
        group.groupName = newGroupName || group.groupName;
        group.color = newColor || group.color;
        state.currentGp = group;
        saveToLocalStorage("groupData", state.groupData);
      }
    },

    setEdit: (state, action) => {
      state.edit = action.payload;
    },

    editNote: (state, action) => {
      const { groupName, note } = action.payload;
      const group = state.groupData.find((g) => g.groupName === groupName);
      if (group && group.notes[state.currentNote]) {
        group.notes[state.currentNote] = note;
        state.currentGp = group;
        saveToLocalStorage("groupData", state.groupData);
      }
    },

    setCurrentGp: (state, action) => {
      state.currentGp = action.payload;
      saveToLocalStorage("currentGp", action.payload);
    },

    setCurrentNote: (state, action) => {
      state.currentNote = action.payload;
      saveToLocalStorage("currentNote", action.payload);
    },

    setEditNoteStatus: (state, action) => {
      state.editNoteStatus = action.payload;
      saveToLocalStorage("editNoteStatus", action.payload);
    },
  },
});
export const {
  setGroupData,
  setNoteData,
  setHandleScreen,
  deleteGrp,
  deleteNote,
  setEdit,
  editGpName,
  setModal,
  setCurrentGp,
  setCurrentNote,
  editNote,
  setEditNoteStatus,
} = userSlice.actions;
export default userSlice.reducer;
