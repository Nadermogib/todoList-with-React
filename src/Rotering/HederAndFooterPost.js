import '../styls.css'
import { Outlet } from 'react-router-dom';

export default function HederAndFooterPost(){


    return(


        <>
        
        <div  className="HederAndFooterPost">

            <h1>Hederpost</h1>
        
        </div>

        <div>

            <Outlet/>
        </div>

        <div className="HederAndFooterPost">


            <h1>Footerpost</h1>
        </div>
        
        
        </>
        



    );
}