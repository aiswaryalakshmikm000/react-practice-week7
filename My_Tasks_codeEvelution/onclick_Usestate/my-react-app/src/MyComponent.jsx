import { useState } from "react"


function MyComponent(){

    const [name,setName] = useState("Guest")
    const handleNameChange = (e) => {
        setName(e.target.value);
    }

    const [quantity, setQuantity] = useState(1)
    const handleQuantityChange = (e) => {
        setQuantity(Number((e.target.value)))
    }

    const [comment, setComment] = useState("")
    const handleCommentChange = (e) => {
        setComment(e.target.value)
    }

    const [payment, setPayment] = useState("")  //can give Visa, Mastercard, Giftcard
    const handlePaymentChange = (e) => {
        setPayment(e.target.value)
    }

    const [shipping, setShipping] = useState("Delivery")
    const handleShippingchange= (e) => {
        setShipping(e.target.value)
    }

    return (<>
            <div>
            <input value={name} type="text" onChange={(e) => handleNameChange(e)}/>
            <p>Name: {name}</p>

            <input value={quantity} type="number" onChange={(e) => handleQuantityChange(e)}/>
            <p>Quantity: {quantity}</p>

            <textarea value={comment} name="comment" placeholder="comment below" onChange={(e) => handleCommentChange(e)}></textarea>
            <p>Comment: {comment}</p>

            <select value={payment} name="select" onChange={(e) => handlePaymentChange(e)} id="">
                <option value=""> Select an  option </option>
                <option value="Visa"> Visa </option>
                <option value="Mastercard"> Mastercard </option>
                <option value="Giftcard"> Giftcard </option>
            </select>
            <p> Payment: {payment}</p>

            
            
            <label>
                <input type="radio" value="Pick up" checked={shipping==="Pick up"} onChange={(e) => handleShippingchange(e)} /> Pick up
            </label>

            <br />

            <label>
                <input type="radio" value="Delivery" checked={shipping==="Delivery"} onChange={(e) => handleShippingchange(e)}/> Delivery
            </label>

            <p> Shipping = {shipping} </p>

            </div>

            
    </>)
}


export default MyComponent