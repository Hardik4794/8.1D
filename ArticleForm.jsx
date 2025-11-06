import React, { useState } from "react";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../firebaseConfig";
import { uploadToCloudinary } from "../utils/cloudinaryUpload";
import "./ArticleForm.css"; 

export default function ArticleForm() {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [content, setContent] = useState("");
  const [file, setFile] = useState(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    let imageUrl = "";
    if (file) {
      imageUrl = await uploadToCloudinary(file, setUploadProgress);
    }

    await addDoc(collection(db, "articles"), {
      title,
      content,
      author,
      imageUrl,
      date: serverTimestamp(),
      type: "article",
    });

    alert("Article posted successfully!");
    setTitle("");
    setContent("");
    setAuthor("");
    setFile(null);
    setUploadProgress(0);
    setLoading(false);
  };
  return (
    <div className="post-form-container">
      <h2 className="form-heading"> Post an Article</h2>

      <form onSubmit={handleSubmit} className="post-form">
        <label>Article Title</label>
        <input
          type="text"
          placeholder="Enter the article title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <label>Author Name</label>
        <input
          type="text"
          placeholder="Enter author name"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          required
        />
        <label>Article Content</label>
        <textarea
          placeholder="Write your article here..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          required
        />
        <label>Upload Image</label>
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setFile(e.target.files[0])}
        />
        {uploadProgress > 0 && (
          <p className="upload-progress">Uploading: {uploadProgress}%</p>
        )}
        <div className="button-container">
          <button type="submit" disabled={loading}>
            {loading ? "Posting..." : "Post Article"}
          </button>
        </div>
      </form>
    </div>
  );
}
