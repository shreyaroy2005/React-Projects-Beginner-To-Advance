import { useState } from "react";

function useToggle(){
    const [toggle, setToggle] = useState(false);

    function TogglerState(){
        setToggle((prv) => !prv);
    }
    return [toggle, TogglerState];
}
export default useToggle;