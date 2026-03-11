import { useState } from "react";
import { connect } from "react-redux";
import NoteForm from "../noteForm/index";
import NoteItem from "../noteItem/index";
import Modal from "../modal/index";
import styles from "./styles.module.css";

const NoteList = ({ notes }) => {
  const [editingNoteId, setEditingNoteId] = useState(null);

  const handleClose = () => setEditingNoteId(null);

  return (
    <div className={styles.noteList}>
      <NoteForm />

      <div className={styles.list}>
        {notes.map((note) => (
          <NoteItem
            key={note.id}
            note={note}
            setEditingNoteId={setEditingNoteId}
          />
        ))}
      </div>

      {editingNoteId && (
        <Modal onClose={handleClose}>
          <NoteForm
            editingNoteId={editingNoteId}
            setEditingNoteId={setEditingNoteId}
          />
        </Modal>
      )}
    </div>
  );
};

const mapStateToProps = (state) => ({
  notes: state.notes,
});

export default connect(mapStateToProps)(NoteList);
