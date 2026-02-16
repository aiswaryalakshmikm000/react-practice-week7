import {useState, useEffect} from 'react'

function WidthHeight () {

    const [width , setWidth] = useState(window.innerWidth)
    const [height, setHeight] = useState(window.innerHeight)


    useEffect(() => {
        window.addEventListener("resize" , handleResize)
        console.log("Event listner added")

        return() => {
            window.removeEventListener("resize", handleResize)
            console.log("Event listner removed")
        }
    },[])

// can also do this   
    // useEffect(() => {
    //     document.title = `Size: ${width} ${height}}`
    // })
    
    

    function handleResize () {
        setWidth(window.innerWidth)
        setHeight(window.innerHeight)
    }


    return (<>
            <p> Width: {width}px </p>
            <p> Height: {height}px </p>
    </>)

}

export default WidthHeight