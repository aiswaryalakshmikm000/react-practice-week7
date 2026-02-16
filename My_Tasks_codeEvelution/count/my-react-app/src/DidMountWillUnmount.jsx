import React, {Component} from "react";

class DidMountWillUnmount extends Component{
    constructor(props){
        super(props) //required to call the parent class constructor (in this case, React.Component).
        this.state = {count:0}
    }
    
   componentDidMount(){
    this.interval = setInterval(() => this.setState(prevState => ({count: prevState.count + 1})), 1000);
   }

   componentWillUnmount(){
    clearInterval(this.interval)
   }

   render(){
    return <h1>{this.state.count}</h1>
   }
}

export default DidMountWillUnmount;

