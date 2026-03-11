import { useState } from "react";
import { connect } from "react-redux";
import { addNote, updateNote } from "../../redux/actions/index";
import styles from "./styles.module.css";

const NoteForm = ({ editingNote, setEditingNoteId, addNote, updateNote }) => {
  const [formData, setFormData] = useState(
    editingNote
      ? { title: editingNote.title, content: editingNote.content }
      : { title: "", content: "" },
  );

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editingNote) {
      updateNote(editingNote.id, formData);
      setEditingNoteId(null);
    } else {
      addNote({ ...formData, id: Date.now().toString() });
    }

    setFormData({ title: "", content: "" });
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <form onSubmit={handleSubmit} className={styles.noteForm}>
      <input
        type="text"
        name="title"
        value={formData.title}
        onChange={handleChange}
        placeholder="Title"
        required
      />
      <textarea
        name="content"
        value={formData.content}
        onChange={handleChange}
        placeholder="Content"
        required
      />
      <button type="submit">{editingNote ? "Update Note" : "Add Note"}</button>
    </form>
  );
};

const mapStateToProps = (state, ownProps) => ({
  editingNote: state.notes.find((note) => note.id === ownProps.editingNoteId),
});

const mapDispatchToProps = { addNote, updateNote };

export default connect(mapStateToProps, mapDispatchToProps)(NoteForm);
