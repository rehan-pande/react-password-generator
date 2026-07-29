import { useState, useCallback,useEffect,useRef } from "react";

function App() {
  const [length, setLength] = useState(15);       //variable & fnc
  const [number, setNumber] = useState(false);    //variable & fnc
  const [char, setChar] = useState(false);        //variable & fnc
  const [password, setPassword] = useState("");   //variable & fnc

  //ref-hook 
  const passwordRef = useRef(null)

  const passwordGenrator = useCallback(() => {
    let pass = "";                               // store password leter here
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"; //definig string

    if (number) str += "0123456789";   //if number checkbox is on append this 
    if (char) str += "!()*+,-:;<=>?@[]^_`{}~"; //if char checkbox is on append this 

    for (let i = 1; i <= length; i++) {      // loop for genrating random number from 1 to length
      let charr = Math.floor(Math.random() * str.length + 1);
      pass += str.charAt(charr);
    }
    setPassword(pass)
  }, [length, number, char, setPassword]);

  const copypasswordtoclipboard = useCallback(() => { passwordRef.current?.select()
    window.navigator.clipboard.writeText(password)
  }, [password])
useEffect(() => {
  passwordGenrator()
},[length,number,char,passwordGenrator])
  return (
    <>
      <div className="w-full max-w-md mx-auto shadow-md rounded-lg px-4 py-3 my-8 text-orange-500 bg-gray-800">
        <h1 className="text-white text-center">Password genrator</h1>
        <div className="flex shadow rounded-lg overflow-hidden mb-4">
          <input
            type="text"
            value={password}
            className="outline-none w-full py-1  px-3 text-black bg-white"
            placeholder="Password"
            readOnly
            ref={passwordRef}
          />
          <button 
          onClick={copypasswordtoclipboard}
          className="outline-none bg-blue-700 text-white px-3 py-0.5 shrink-0">
            copy
          </button>
        </div>
        <div className="flex text-sm gap-x-2">
          <div className="flex items-center gap-x-1">
            <input
              type="range"
              min={6}
              max={100}
              value={length}
              className="curser-pointer"
              onChange={(e) => {
                setLength(e.target.value);
              }}
            />
            <label>Length:{length}</label>
            <div className="flex items-center gap-x-1">
              <input
                type="checkbox"
                defaultChecked={number}
                id="numberInput"
                onChange={() => {
                  setNumber((prev) => !prev);
                }}
              />
              <label htmlFor="numberInput">Numbers</label>
            </div>
            <div className="flex items-center gap-x-1">
              <input
                type="checkbox"
                defaultChecked={char}
                id="charInput"
                onChange={() => {
                  setChar((prev) => !prev);
                }}
              />
              <label htmlFor="charInput">Character</label>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
export default App;
