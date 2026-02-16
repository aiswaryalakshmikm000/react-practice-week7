import { forwardRef } from "react";

// now we can just pass function Chile({ref,...props}) {}  ooor just (props) then inside props.ref
const Child = forwardRef((props, ref) => {   //prop is normal prop from the parent.. // but the ref is forward ref from the parent
    // else (_, ref) can be also give 
    //prop have classname, placeholder etc
    return <input ref={ref} type="text" placeholder="Type"/>
})

export default Child