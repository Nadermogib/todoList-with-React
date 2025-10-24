import "./styls.css";
import { Route, Routes, Link } from "react-router-dom";
import Home from "./Rotering/Home";
import Contectus from "./Rotering/Conectus";
import Post from "./Rotering/Post";
import PostDitels from "./Rotering/PostDitels";
import one from "./imegs/361.jpg";
import tow from "./imegs/362.jpg";
import tree from "./imegs/366.jpg";
import four from "./imegs/images.jpg";
import five from './imegs/one.jpg'
import { PostContxt } from "./Context/UserCotext";
import Notfound from "./Rotering/Notfound";
import Addpost from "./Rotering/Addpost";
import DeletePost from "./Rotering/DeletePost"
import HederAndFooterPost from "./Rotering/HederAndFooterPost";


  let posts = [
    {
      id: 1,
      post_titel: "CatOne",
      postBody: "the cate one very nice and it has mor and more hire and ",
      post_imeg: one,
    },
    {
      id: 2,
      post_titel: "CatTow",
      postBody: "the cate Tow very nice and it has mor and more hire and ",
      post_imeg: tow,
    },
    {
      id: 3,
      post_titel: "CatTree",
      postBody: "the cate tree very nice and it has mor and more hire and ",
      post_imeg: tree,
    },
    {
      id: 4,
      post_titel: "CatFour",
      postBody: "the cate four very nice and it has mor and more hire and ",
      post_imeg: four,
    },
    {
      id: 5,
      post_titel: "CatFive",
      postBody: "the cate Five very nice and it has mor and more hire and ",
      post_imeg: five,
    },
  ];
function AppRoutring() {
  



  return (
    <>

     <PostContxt.Provider value={posts}>
      

      <div className="Heder">
        <Link to="/Home">
          <button className="btn"> Home</button>
        </Link>

        <Link to="/Contectus">
          <button className="btn"> Contectus</button>
        </Link>
        <Link to="/Post">
          <button className="btn"> Post</button>
        </Link>
        <Link to="PostDitels/3">
          <button className="btn"> PostDitels</button>
        </Link>

      </div>

      <div className="app">
     
        <Routes>
          <Route path="/Home" element={<Home />}></Route>
           <Route path="/" element={<Home />}></Route>
           
          <Route path="/Contectus" element={<Contectus />}></Route>

          <Route path="/Post" element={<HederAndFooterPost/>}>
          <Route index element={<Post />}></Route>
          <Route path="PostDitels/:PostID" element={<PostDitels/>}></Route>
          <Route path="Addpost" element={<Addpost/>}></Route>
          <Route path="DeletePost" element={<DeletePost/>}></Route>


          </Route>
            <Route path="*"  element={<Notfound/>}></Route>
        </Routes>
      </div>

      </PostContxt.Provider>
    </>
  );
}

export default AppRoutring;
