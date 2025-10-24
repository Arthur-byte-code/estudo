
import propTypes from 'prop-types';
// props é basicamente um objeto | que contém todas as propriedades passadas para o componente
function Student( {name="Unknown", age=0, isStudent=false}) {


return (

    <div>
        <p>Name: {name}</p>
        <p>Age: {age}</p>
        <p>Is Student: {isStudent ? "Yes" : "No"}</p>
        <br></br>
    </div>
    

)
}

// trecho para garantir o tipo de informação que está sendo passada
// é uma boa prática usar prop types quand se usa props
Student.propTypes = {
    name: propTypes.string,
    age: propTypes.number,
    isStudent: propTypes.bool
}

Student.defaultProps = {
    name: "Unknown",
    age: 0,
    isStudent: false
}


export default Student;