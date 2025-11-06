import React, { useEffect, useState } from "react";
import {
  collection,
  onSnapshot,
  query,
  orderBy,
  deleteDoc,
  doc,
} from "firebase/firestore";
import { db } from "../firebaseConfig";

export default function FindQuestions() {
  const [posts, setPosts] = useState([]);
  const [search, setSearch] = useState("");
  const [tagFilter, setTagFilter] = useState("");
  const [dateFilter, setDateFilter] = useState("");
  const [expandedId, setExpandedId] = useState(null);

  useEffect(() => {
    const q = query(collection(db, "questions"), orderBy("date", "desc"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setPosts(data);
    });
    return () => unsubscribe();
  }, []);

  const filtered = posts.filter((post) => {
    const titleMatch =
      !search || post.title?.toLowerCase().includes(search.toLowerCase());

    const tagMatch =
      !tagFilter || post.tag?.toLowerCase().includes(tagFilter.toLowerCase());

    let dateMatch = true;
    if (dateFilter && post.date?.toDate) {
      const postDate = post.date.toDate();
      const postDateStr = postDate.toISOString().split("T")[0]; 
      const selectedDateStr = new Date(dateFilter).toISOString().split("T")[0];
      dateMatch = postDateStr === selectedDateStr;
    }

    return titleMatch && tagMatch && dateMatch;
  });

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this post?")) {
      await deleteDoc(doc(db, "questions", id));
    }
  };

  return (
    <div className="find-questions">
      <h2>Find Posts</h2>

      <div className="filter-inputs">
        <div>
          <label>Search by Title</label>
          <input
            type="text"
            placeholder="Enter title..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div>
          <label>Filter by Tag</label>
          <input
            type="text"
            placeholder="Enter tag..."
            value={tagFilter}
            onChange={(e) => setTagFilter(e.target.value)}
          />
        </div>

        <div>
          <label>Filter by Date</label>
          <input
            type="date"
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
          />
        </div>
      </div>

      <div className="card-list">
        {filtered.length === 0 ? (
          <p>No posts found.</p>
        ) : (
          filtered.map((post) => (
            <div key={post.id} className="card">
              <h3>{post.title}</h3>
              <p>
                <strong>Tag:</strong> {post.tag}
              </p>
              <p>
                <strong>Date:</strong>{" "}
                {post.date?.toDate
                  ? post.date.toDate().toLocaleString()
                  : "No Date"}
              </p>
              {post.imageUrl && (
                <img src={post.imageUrl} alt="question" width="150" />
              )}

              <button
                onClick={() =>
                  setExpandedId(expandedId === post.id ? null : post.id)
                }
              >
                {expandedId === post.id ? "Hide Details" : "View Details"}
              </button>
              <button onClick={() => handleDelete(post.id)}>Delete</button>

              {expandedId === post.id && (
                <div className="details">
                  <p>{post.description}</p>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
