import "./styls.css";
import Boutton from "./Boutton";
export default function Sidebar() {

  const titels=[

    {id:1,titel:"Tetcher"},
    {id:2,titel:"Doctor"},
    {id:3,titel:"Nirce"},
    {id:4,titel:"Enginerr"},
    {id:5,titel:"Maneger"}
  ]

  const titelList=titels.map((element)=>{

    

    
    return <Boutton key={element.id} titel={element.titel} />
    


  });

  


  
  return (
    <div className="sidebar ">



      {titelList}
      {/* <Boutton titel="doclor" /> 

      <Boutton titel="doclor"/>

      <Boutton titel="doclor" />

      <Boutton titel="doclor"/>

      <Boutton titel="doclor"/>

      <Boutton titel="doclor"/>

      <Boutton titel="doclor"/>

      <Boutton  titel="osama"/>

      <Boutton titel="gamial" />

      <Boutton titel="said" /> */}

      {/* <Boutton titel="doclor" /> */}
    </div>
  );
}
