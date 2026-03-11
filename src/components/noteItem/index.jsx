import styles from "./styles.module.css";
import { connect } from "react-redux";
import { deleteNote } from "../../redux/actions/index";

const NoteItem = ({ note, deleteNote, setEditingNoteId }) => {
  return (
    <div className={styles.noteItem}>
      <h3>{note.title}</h3>
      <p>{note.content}</p>
      <div className={styles.buttons}>
        <button onClick={() => setEditingNoteId(note.id)}>Edit</button>
        <button onClick={() => deleteNote(note.id)}>Delete</button>
      </div>
    </div>
  );
};

const mapDispatchToProps = { deleteNote };

export default connect(null, mapDispatchToProps)(NoteItem);
