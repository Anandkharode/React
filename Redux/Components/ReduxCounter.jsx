import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import  CounterSlice from "../CounterSlice.js"

const action = CounterSlice.actions;
function ReduxCounter() {
    
 const initial_count = useSelector((Store) => Store.counterState.count );
 const name = useSelector((store) => store.counterState.name );
 const dispatch = useDispatch();

const increment = () =>{
   dispatch(action.increment());
}
const decrement = () =>{
   dispatch(action.decrement());
} 

//  ui
    return <div style={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        width: "100vw"

    }}>
        <button onClick={increment}>+</button>
        <p> Count : {initial_count} 
            Name : {name}
        </p>
        <button onClick={decrement}>-</button>
    </div>
}
export default ReduxCounter;

