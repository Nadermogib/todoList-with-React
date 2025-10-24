import "./../styls.css"
import one from './../imegs/one.jpg'
import { useParams } from "react-router-dom";
import { PostContxt } from "../Context/UserCotext";
import { useContext } from "react";
import Notfound from "./Notfound";

export default function PostDitels() {

    const {PostID}=useParams()
      let Posts=useContext(PostContxt)

      const PostDitels=Posts.filter((p)=>{

        return p.id==PostID
      })
          
        if(PostDitels.length !==0){

               console.log(PostDitels)

            return(

           <>

           <h2 className="POST_TITEL">POSTSDitels</h2>
        <div className="Post_ditels">

            <div className="post_d_con">
                <img className="imeg_dites" src={PostDitels[0].post_imeg}/>
                <div className="post_b">

                 <h3>{PostDitels[0].post_titel}</h3>
                 <p>{PostDitels[0].postBody}</p>
                </div>

            </div>
        </div>
           </>
    )

        }else{

        
          

          return <Notfound/>
        }
  
    
}