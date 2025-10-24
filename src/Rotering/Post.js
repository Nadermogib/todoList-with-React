import "../styls.css";
import { useContext } from "react";
import { PostContxt } from "../Context/UserCotext";

import { Link } from "react-router-dom";

export default function Post() {

 let posts=useContext(PostContxt)
  let PostList = posts.map((p) => {
    return (
      <Link key={p.id} to={`PostDitels/${p.id}`}>
        <div className="post_e">
          <img className="img_post" src={p.post_imeg} alt=""></img>

          <h4>{p.post_titel}</h4>
        </div>
      </Link>
    );
  });

  return (
    <>
      <h2 className="POST_TITEL">POSTS</h2>
     
        <div className="posts_con">{PostList}</div>
    </>
  );
}
