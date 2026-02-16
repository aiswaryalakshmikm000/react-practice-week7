

function Food({myFood}){

    // const food_1= "Orange";
    // const food_2= "Banana";

    return(
        <ul>
            <li>Apple</li>
            <li>{myFood.fruit1}</li>
            <li>{myFood.fruit2.toUpperCase()}</li>
        </ul>
    );
}

export default Food