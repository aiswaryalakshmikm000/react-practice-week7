
import PropTypes from 'prop-types'

function Student(props) {

    return (
        <div className="student">
            <p>Name: {props.name}</p>
            <p>Age: {props.age}</p>
            <p>Student: {props.isStudent ? "Yes" : "No"}</p>
            <p>Pass: {props.isPass ? "Yes" : "No"}</p>
        </div>
    )
}


// PROPTYPES = FOR THE DATA TYPE OF PROPS : helps for debugging the error as in the {number} "string" {boolean}also give ternary operator yes or no
Student.propTypes = {
    name: PropTypes.string,
    age: PropTypes.number,
    isStudent: PropTypes.bool,
    isPass: PropTypes.bool,
}


//DEFAULT PROPS: incase if the prop value is not passed from the parent component
Student.defaultProps = {
    name: "Guest",
    age: 0,
    isStudent: false,
    isPass: false
}


export default Student