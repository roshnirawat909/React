import React from "react";

let [inpValue, setInpValue] = useState(null);

function Input({toDos,setToDos}) {
    return (
        <div  className=" px-2 py-4 text-black ">
            <input type="text"  className="px-2 py-4 text-black"  placeholder="Enter the Tasks"/>
            <button type="button" className="px-2 py-4 text-black">Add Task</button>
        </div>
    )
}

export default Input;