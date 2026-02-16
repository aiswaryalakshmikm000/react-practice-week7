//================================================fetch = post ====================================

fetch('https://api.example.com/users', {
    method: 'POST',
    headers: {'Content-Type' : 'application/json', 'Authorization': 'Bearer your_token_here', 'X-Custom-Header': 'customValue'},
    credentials: 'include',  //when using cookies
    body: JSON.stringify({name: 'aishu'})
})
.then(res => res.json())
.then(data => console.log(data))
.catch(err => console.log(err))

//====================================================axios = post ==================================
import axios from 'axios'

axios.post('https://api.example.com/users', //url
  {name: 'aishu'}, //body 
  {                                 // config body
    headers: {  //axios set json automatically
      'Authorization': 'Bearer your_token_here',
      'X-Custom-Header': 'customValue'
    }, 
    withCredentials: true     
  }
)
.then(res => console.log(res.data))
.catch(err => console.log(err))

//==============================================fetch = get =======================================

fetch("https://api.example.com/data")
  .then(response => {
    console.log(response.status);
    return response.json()})
  .then(data => console.log(data))
  .catch(error => console.error("Error:", error));


//============================================= axios = get ========================================  
import axios from "axios";

axios.get("https://api.example.com/data")
  .then(response => {
    console.log(response.status); 
    console.log(response.data)})
  .catch(error => console.error("Error:", error));
