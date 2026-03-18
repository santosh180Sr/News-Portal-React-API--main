import React, { useState, useEffect } from "react";
import axios from "axios";
import "./styles.css";

function FakePostList() {

  const [posts, setPosts] = useState([]);
  const [filteredPosts, setFilteredPosts] = useState([]);
  const [userId, setUserId] = useState("");

  const fetchPosts = () => {

    axios.get("https://dummyjson.com/posts")
      .then((response) => {

        setPosts(response.data.posts);
        setFilteredPosts(response.data.posts);

      });

  };

  useEffect(() => {

    fetchPosts();

  }, []);

  const filterPosts = (e) => {

    const value = e.target.value;
    setUserId(value);

    if (value === "") {

      setFilteredPosts(posts);

    } else {

      setFilteredPosts(
        posts.filter((post) => post.userId === Number(value))
      );

    }

  };

  return (

    <div className="container">

      <h2>Fake API Posts</h2>

      <button onClick={fetchPosts}>Refresh</button>

      <br /><br />

      <select value={userId} onChange={filterPosts}>
        <option value="">All Users</option>
        <option value="1">User 1</option>
        <option value="2">User 2</option>
        <option value="3">User 3</option>
      </select>

      {filteredPosts.map((post) => (

        <div key={post.id} className="card">

          <h3>{post.title}</h3>
          <p>{post.body}</p>

        </div>

      ))}

    </div>
  );
}

export default FakePostList;
