function Button(){

    
    const handleClick = () => console.log("OCUCH!") //only for one line of code

//==============================================================================================

    const handleClick2 = (name) => console.log(`${name} stop clicking me`);
    
//=======================================================================================================

let count = 0
const handleClick3 = (name1) => {
    if(count <3) {
        count++
        console.log(`${name1} you clicked me ${count} times`);
    }else{
        console.log(`${name1}, stop clicking me!`);   
    }
}

//==================================================EVEMT OBJECT==================================================================

const handleClick4 = (e) => console.log(e) //event object

const handleClick5 = (e) => {
    e.target.textContent = "OUCH!" // to change the text content . trget prop in the evnt obejtc
    console.log("onclick text content changed")
}

const handleClick6 = (e) => {
    e.target.textContent = "OUCH!"
    console.log("ondoubleclick text content changed")
}

    return (<>

    <button onClick={handleClick}> Click me </button> <br /> <br />
    <button onClick={() => handleClick2("aishu")}> Click me </button>  <br /> <br />  {/*  () => is given not immediately call the evnt */}
    <button onClick={() => handleClick3("aishu")}> Click me </button>   <br /> <br />
    <button onClick={(e) => handleClick4(e)}> Click me </button>   <br /> <br />
    <button onClick={(e) => handleClick5(e)}> Click me </button>   <br /><br />
    <button onDoubleClick={(e) => handleClick6(e)}> Click me </button>



    </>)
}


export default Button