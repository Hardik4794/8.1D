import React, { useState } from "react";
import "./Home.css";
import Question from "./Components/QuestionForm";
import Article from "./Components/ArticleForm";
function Home() {
const [postType, setPostType] = useState("");
return (
<div>
<h1><b>New Post</b></h1>
<div className="post">
<p><b>Select Post Type:</b></p>
<input
type="radio"
value="question"
checked={postType === "question"}
onChange={() => setPostType("question")}
/>
<label>Question</label>
<input
type="radio"
value="article"
checked={postType === "article"}
onChange={() => setPostType("article")}
/>
<label>Article</label>
</div>
{postType === "question" ? (
<Question />
) : postType === "article" ? (
<Article />
) : null}
</div>
);
}
export default Home;