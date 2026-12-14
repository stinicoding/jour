import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogContentText,
  DialogTitle,
  DialogActions,
} from "@mui/material";
import good from "../pictures/smiley_good.jpg";
import bad from "../pictures/smiley_bad.jpg";
import api from "../api.js";

function Habits({ goodHabits, setGoodHabits, badHabits, setBadHabits }) {
  const [newHabit, setNewHabit] = useState("");
  const [smiley, setSmiley] = useState("good");
  const [open, setOpen] = useState(false);
  const [selectedHabitId, setSelectedHabitId] = useState("");
  const [selectedHabitName, setSelectedHabitName] = useState("");

  //console.log(newHabit);
  //console.log(goodHabits);
  //console.log(badHabits);
  //console.log(selectedHabit);

  const handleClickOpen = (hab) => {
    setSelectedHabitId(hab._id);
    setSelectedHabitName(hab.name);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const getHabits = async () => {
    try {
      const res = await api.get("/habits");
      //console.log(res.data.good);
      setGoodHabits(res.data.good);
      setBadHabits(res.data.bad);
    } catch (error) {
      console.log(error);
    }
  };

  const toggleSmiley = () => {
    setSmiley((prev) => (prev === "good" ? "bad" : "good"));
  };

  const saveHabit = async () => {
    try {
      await api.post("/habits", {
        name: newHabit,
        typeofhabit: smiley,
        color: "#ffffff",
      });
    } catch (error) {
      console.log(error);
    }
  };

  const addNewHabit = async () => {
    await saveHabit();
    await getHabits();
    setNewHabit("");
  };

  const updateHabit = async (id, color) => {
    //console.log(typeof color);
    try {
      await api.patch(`/habits/${id}`, { color });
      await getHabits();
    } catch (error) {
      console.log(error);
    }
  };

  const deleteHabit = async (hab_id) => {
    //console.log(hab_id);
    try {
      setOpen(false);
      await api.delete(`/habits/${hab_id}`); // also deletes its logs
      await getHabits();
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getHabits();
  }, []);

  return (
    <div>
      <section>
        <h3 className="center">add new {smiley} habit</h3>
        <div className="flex">
          <img
            className="habit-smiley clickable"
            src={smiley === "good" ? good : bad}
            onClick={toggleSmiley}
          />
          <input
            value={newHabit}
            onChange={(e) => setNewHabit(e.target.value)}
          />
          <button onClick={addNewHabit}>+ add</button>
        </div>
      </section>
      <section className="habit_list">
        <div>
          {goodHabits?.length > 0 && <ul className="bold">good habits</ul>}
          {goodHabits?.map((hab) => (
            <li key={hab._id}>
              <p>{hab.name}</p>
              <div className="habit_adjustments">
                <input
                  type="color"
                  className="colorpicker"
                  value={hab.color}
                  onChange={(e) => updateHabit(hab._id, e.target.value)}
                />
                <button onClick={() => handleClickOpen(hab)}>x</button>
              </div>
            </li>
          ))}
        </div>
        <div>
          {badHabits?.length > 0 && <ul className="bold">bad habits</ul>}
          {badHabits?.map((hab) => (
            <li key={hab._id}>
              <p>{hab.name}</p>
              <div className="habit_adjustments">
                <input
                  type="color"
                  className="colorpicker"
                  value={hab.color}
                  onChange={(e) => updateHabit(hab._id, e.target.value)}
                />
                <button onClick={() => handleClickOpen(hab)}>x</button>
              </div>
            </li>
          ))}
        </div>
      </section>
      <Dialog
        open={open}
        onClose={handleClose}
        disableRestoreFocus //prevents aria errors
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle id="alert-dialog-title">
          {`Delete ${selectedHabitName}`}
        </DialogTitle>
        <DialogContent>
          <DialogContentText id="alert-dialog-description">
            Do you really want to remove the Habit "{selectedHabitName}" from
            your list and all the belonging logs to it?
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <button onClick={() => deleteHabit(selectedHabitId)}>Yes</button>
          <button onClick={handleClose}>No</button>
        </DialogActions>
      </Dialog>
    </div>
  );
}

export default Habits;
