import { useState } from "react";

function Form() {
    let [name, setName] = useState("");
    let [email, setEmail] = useState("");
    let [password, setPassword] = useState("");

    function submitHendler(e) {
        e.preventDefault();
    }

    return (
        <>
            <form className="w-full sm:w-3/4 md:w-2/3 lg:w-2/5 border border-[#bc9cf3] rounded-lg m-auto my-10 p-4" onSubmit={submitHendler}>
                <div className="w-full py-2">
                    <label className="text-lg">Name</label>
                    <input type="text" placeholder="Enter Your Name" className="w-full border border-gray-300 p-2 rounded-xl mt-2" value={name} onChange={(e) => setName(e.target.value)} />
                </div>
                <div className="w-full py-2">
                    <label className="text-lg">Email</label>
                    <input type="eamil" placeholder="Enter Your Email" className="w-full border border-gray-300 p-2 rounded-xl mt-2" value={email} onChange={(e) => setEmail(e.target.value)} />
                </div>
                <div className="w-full py-2">
                    <label className="text-lg">Password</label>
                    <input type="password" placeholder="Enter Your Password" className="w-full border border-gray-300 p-2 rounded-xl mt-2" value={password} onChange={(e) => setPassword(e.target.value)} />
                </div>
                <div className="w-full text-center py-2 ">
                    <button className="px-6 py-2 text-white bg-[#bc9cf3] rounded-lg hover:bg-[#875bd3]">Submit</button>
                </div>
            </form>
        </>
    )
}
export default Form