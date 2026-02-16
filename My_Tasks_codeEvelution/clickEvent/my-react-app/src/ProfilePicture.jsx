

function ProfilePicture(){

    const imageUrl = './src/assets/profile.jpg';

    const handleClick = (e) => console.log("ouch!")
    const handleClick1 = (e) => e.target.style.display = "none"

    return(
        
        <>
        <img onClick={(e) => handleClick(e)} src= {imageUrl} alt="Profile picture" /> <br /><br />
        <img onDoubleClick={(e) => handleClick1(e)} src={imageUrl} alt="Profile picture" />
        </>
    
    )

}

export default ProfilePicture