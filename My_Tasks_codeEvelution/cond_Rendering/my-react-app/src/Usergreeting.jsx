
import PropTypes from "prop-types"

function Usergreeting(props){  //or else ({ isloggedIn, userName })

    // if(props.isloggedIn){
    //     return (<h2>Welcome {props.userName}</h2>);
    // }else{
    //     return(<h2>Please log in to continue</h2>)
    // }

//=======================================TERNARY1======================================================

    // return (props.isloggedIn ? <h2 className="welcome-message">Welcome {props.userName}</h2> :
    //                             <h2 className="login-prompt">Please login to continue</h2>)
    
//=======================================TERNARY2======================================================

const welcomeMessage = <h2 className="welcome-message">
    Welcome {props.userName}
    </h2>

const loginPrompt = <h2 className="login-prompt">
    Please login to continue
    </h2>

    return (props.isloggedIn ? welcomeMessage : loginPrompt)

}

Usergreeting.propTypes = {
    isloggedIn: PropTypes.bool,
    userName: PropTypes.string,
}

Usergreeting.defaultProps= {
    isloggedIn: false,
    userName: "Guest",
}


export default Usergreeting