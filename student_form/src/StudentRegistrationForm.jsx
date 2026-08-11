import { useState } from "react";
export const StudentRegistrationForm = () =>{

    const[formData, setFormData] = useState({
        name: "",
        email: "",
        course: "",
        age: ""
    })
    
    function handleChange(e){
        const { name, value } = e.target
        setFormData((prevData) => ({
            ...prevData,
            [name]: value
        }))
    }

    function handleSubmit(e) {
        e.preventDefault()
        console.log("Student data submitted:", formData)
    }
    
    return(
        <div>
            <form onSubmit={handleSubmit}>
                <input 
                    type="text" 
                    placeholder="Enter Name" 
                    value={formData.name}
                    onChange={handleChange}
                    name="name"
                />
                <br /><br />
                <input 
                    type="email" 
                    placeholder="Enter Email" 
                    value={formData.email}
                    onChange={handleChange}
                    name="email"
                />
                <br /><br />
                <input 
                    type="text" 
                    placeholder="Enter Course" 
                    value={formData.course}
                    onChange={handleChange}
                    name="course"
                />
                <br /><br />
                <input 
                    type="number" 
                    placeholder="Enter Age" 
                    value={formData.age}
                    onChange={handleChange}
                    name="age"
                />
                <br /><br />
                <button type="submit">Submit</button>
            </form>
        </div>
    )
}