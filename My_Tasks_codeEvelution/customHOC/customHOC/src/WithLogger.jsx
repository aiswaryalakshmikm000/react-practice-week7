const WithLogger = (WrappedComponent) => {
    return function enhancedComponent(props) {  //loggermessage will get the enhancedComponent as it returns on loggermessage(message) call
        console.log(`rendered: ${WrappedComponent.name}`)
        return <WrappedComponent {...props}/>    //same as return <Message name="aishu"/>
    }
}

export default WithLogger