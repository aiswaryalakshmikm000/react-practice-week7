
import PropTypes from 'prop-types'

function List(props) {

    const category = props.category 
    const items = props.items  //fruits and vegs obj

    const listItems = items.map((item) => <li key=  {item.id}>
                                                    {item.name}: &nbsp;   {/* non-breaking space  */}
                                                    <b> {item.calories} </b>
                                                    </li>)

    return (<>
            <h3 className="list-category"> {category} </h3> 
            <ol className="list-items"> {listItems} </ol>
            </> )


}

List.propTypes ={
    category: PropTypes.string,
    items: PropTypes.arrayOf(propTypes.shape({id: PropTypes.number, name: PropTypes.string, calories: PropTypes.number}))
}

List.defaultProps = {
    category: 'category',
    items: []   //if not given the whole display will not render..by giving this atleast the fruits headding will be there
}

export default List 
