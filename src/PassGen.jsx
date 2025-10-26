import React, { useEffect, useRef, useState } from 'react'

function PassGen() {
    let [password, setPass] = useState('Hello')
    let [length, setLength] = useState(5)
    let [numberReq, setnumberReq] = useState(false)
    let [charReq, setCharReq] = useState(false)
    let [popup, setpopup] = useState('none')

    let [state , setState] = useState([
        {
            id: 1,
            name: 'mubbashir' 
        },

        {
            id: 2,
            name: 'shabbir' 
        },

        {
            id: 3,
            name: 'hasseb' 
        },
    ])
  var [todo, setTodo] = useState(
        { id: 4,
            name: 'shabbir' }
    )
    // var todo = { id: 4,name: 'Qasim' }
    const updateTodo = (id, todo) => {
        setState((prev) => prev.map((prevTodo) => (prevTodo.id === id ? todo : prevTodo )))
    
        
      }
    const stateUpdate = ()=>{
      updateTodo(2, {...todo, name:'ume hani'})
}
console.log(state)


    var pass = 'abcdefghijklmnopqrstuvwxyz'
    var number = 12345678910
    var char = '@!$#&%()*^'
    useEffect(() => {
      
        console.log(state)

        console.log(charReq)
        numberReq ? pass += number : ''
        charReq ? pass += char : ''


        var newpassword = ''
        for (var i = 1; i <= length; i++) {
            var indexNo = Math.floor(Math.random() * pass.length)
            newpassword += pass.charAt(indexNo)

        }
        setPass(newpassword)


    }, [length, numberReq, charReq])


    const inputRef = useRef(null);

    // Function to handle copying text
    const copyText = () => {
    
        // Access the value of the input field
        const inputValue = inputRef.current.value;

        // Create a temporary textarea element to copy the text
        const tempTextarea = document.createElement("textarea");
        tempTextarea.value = inputValue;
        document.body.appendChild(tempTextarea);
        // setpopup(()=>'d-block')
        setpopup('block')


        setTimeout(() => {
            console.log(123)
        setpopup('none')

        }, 2000);

        console.log(popup)

        // Select the text inside the temporary textarea
        tempTextarea.select();

        // Copy the selected text
        document.execCommand("copy");

        // Remove the temporary textarea
        document.body.removeChild(tempTextarea);
    };

    return (
        <>
        <button onClick={stateUpdate}>stateUpdate</button>
        <div className="main bg-dark position-absolute top-50 start-50 translate-middle">
            <div className="container px-3 py-5 bg-white text-dark rounded-3 passGenBox">
                <h1 className='fs-1 '>Password Generator</h1>
                <div className="my-5 d-flex">
                    <input type="email" value={password} ref={inputRef} className="form-control rounded-start-2 rounded-end-0" id="exampleFormControlInput1" readOnly placeholder="Password" />
                    <button className=' btn btn-primary border-0 rounded-0' onClick={copyText} >Copy</button>
                </div>
                <div className="container handler">
                    <div className="row  align-items-center">
                        <div className="col">
                            <input type="range" value={length} onChange={(e) => setLength(e.target.value)} className='text-dark bg-dark' name="" id="" min={0} max={20} />
                        </div>
                        <div className="col">
                            <label htmlFor="" className='fs-5'>Length :</label>
                            <span> {length} </span>
                        </div>
                        <div className="col">
                            <input type="checkbox" onChange={() => setnumberReq((previous) => !previous)} name="" id="" />
                            <label htmlFor="" className='fs-5 ms-2'> Number </label>
                        </div>
                        <div className="col">
                            <input type="checkbox" onChange={() => setCharReq((previous) => !previous)} name="" id="" />
                            <label htmlFor="" className='fs-5 ms-2'> Character </label>
                        </div>
                    </div>
                </div>
            </div>
            </div>
        {/* popup (copy text message box)*/}
            <div className= 'toast position-absolute bottom-0  end-0 bg-white text-dark ' style={{display:`${popup}`}} role="alert" aria-live="assertive" aria-atomic="true">
                <div class="d-flex">
                    <div class="toast-body">
                        copied to clipboad
                    </div>
                    <button type="button" class="btn-close me-2 m-auto" data-bs-dismiss="toast" aria-label="Close"></button>
                </div>
            </div>
        {/* popup (copy text message box)*/}

        </>
    )
}

export default PassGen