import profilePic from './assets/profile.jpg'

function Card(){

    return(
        <div className="card">
            <img src= {profilePic} alt="profile picture"></img>
            <h2> Inderio </h2>
            <p> We will help you to buld your dream home </p>
        </div>
    );

}

export default Card