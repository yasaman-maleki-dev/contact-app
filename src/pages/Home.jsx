import { useEffect, useState, useCallback } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import styles from "./Home.module.css";
import { toast } from "react-toastify";

const ContactRow = ({ item, index, onDelete }) => (
  <tr className={styles.tableRow}>
    <td>{index + 1}</td>
    <td>{item.name}</td>
    <td>{item.contact}</td>
    <td>{item.email}</td>
    <td>
      <Link to={`/update/${item.id}`}>
        <button className={styles.editButton}>Edit</button>
      </Link>
      <button className={styles.delete} onClick={() => onDelete(item.id)}>
        Delete
      </button>
      <Link to={`/view/${item.id}`}>
        <button className={styles.view}>View</button>
      </Link>
    </td>
  </tr>
);

function Home() {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchContacts = useCallback(async () => {
    setLoading(true);
    try {
      const res = await axios.get("http://localhost:5000/contacts");
      setContacts(res.data);
    } catch (err) {
      console.error("Error fetching contacts", err);
      toast.error("Error loading contacts");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchContacts();
  }, [fetchContacts]);

  const onDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this contact?")) {
      try {
        await axios.delete(`http://localhost:5000/contacts/${id}`);
        toast.success("Contact deleted successfully");
        fetchContacts();
      } catch (err) {
        console.error("Delete failed", err);
        toast.error("Failed to delete contact");
      }
    }
  };

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>📇 Contact List</h2>
      {loading ? (
        <p>Loading...</p>
      ) : contacts.length === 0 ? (
        <p className={styles.empty}>No contacts found.</p>
      ) : (
        <div className={styles.tableWrapper}>
          <table className={styles.table}>
            <thead>
              <tr className={styles.tableHeadRow}>
                <th>No.</th>
                <th>Name</th>
                <th>Contact</th>
                <th>Email</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {contacts.map((item, index) => (
                <ContactRow
                  key={item.id}
                  item={item}
                  index={index}
                  onDelete={onDelete}
                />
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default Home;
