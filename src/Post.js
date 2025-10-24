import "./styls.css";
export default function Post(props){

    return(



          <div className="post">

            <h4>{props.children}</h4>
            <hr/>
            <p>{props.body}</p>



          </div>
    );
}