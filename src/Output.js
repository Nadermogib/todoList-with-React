
export default function Output(Props){

    const Name=Props.Name
    const Age=Props.Age
    const Password=Props.Password
    const IsStudent=Props.IsStudent?"Student":"NotStudnt"
    const Six=Props.Six
    const City=Props.City
    const IsMarrid=Props.IsMarrid=="YES"?"Marrid":"NotMarrid"

    return(
        <div>
            <h2>Hello'{Name}</h2>
              <h2>You Are Sinup Secssfully</h2>
              <h6>Your Information Are:</h6>
              <hr/>
              <p>YourName:{Name}</p>
               <p>YourAge:{Age}</p>
               <p>YourPass:{Password}</p>
               <p>You Are:{Six}</p>
               <p>You Are:{IsStudent} And You Are {IsMarrid}</p>
               <p>You Are Living in:{City}</p>

        </div>
    );
}