function List() {

    //======================================array===========================================

    // const fruits = ["Apple" ,"Banana", "Orange", "Grapes", "Pineapple"]
    // const listFruits = fruits.map((fruit) => <li>{fruit}</li>)
    // return (<ol> {listFruits} </ol>)

    //======================================object==========================================

    const fruits = [{id: 1, name: "Apple", calories: 95},
                    {id: 2, name: "Banana", calories: 45},
                    {id: 3, name: "Orange",calories: 105},
                    {id: 4, name: "Grapes",calories: 159},
                    {id: 5, name: "Pineapple", calories: 37}];

    // //lexicographic means in alphabetic order
    // // fruits.sort((a,b) => a.name.localeCompare(b.name))  //ALPHABETIC
    // // fruits.sort((a,b) => b.name.localeCompare(a.name)) //REVERSE ALPSHABETIC
    // // fruits.sort((a,b) => a.calories - b.calories)
    //  fruits.sort((a,b) => b.calories - a.calories)

    // // const listFruits = fruits.map((fruit) => <li key={fruit.id}> 
    // //                                         {fruit.name}: &nbsp;
    // //                                         <b>{fruit.calories}</b> 
    // //                                         </li>)

    //-----------------------------------

    const lowCalfruits = fruits.filter((fruit) => fruit.calories <100)

    const listFruits = lowCalfruits.map((lowCalfruit) => <li >
                                                        {lowCalfruit.name}: &nbsp; 
                                                        <b> {lowCalfruit.calories} </b></li>)

    return ( <ol> {listFruits} </ol>)


}

export default List 