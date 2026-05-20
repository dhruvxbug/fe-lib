import axios from "axios";
import { useRef } from "react"
import { useNavigate } from "react-router-dom";
import { BACKEND_URL } from "../config";
import { Input } from "../components/Input";
import { Button } from "../components/Button";

export function Signup(){
    const usernameRef = useRef<HTMLInputElement>(null);
    const passwordRef = useRef<HTMLInputElement>(null);
    const emailRef = useRef<HTMLInputElement>(null);
    const firstNameRef = useRef<HTMLInputElement>(null);
    const lastNameRef = useRef<HTMLInputElement>(null);
    const navigate = useNavigate();

    async function signup(){
        const username = usernameRef.current?.value;
        const password = passwordRef.current?.value;
        const email = passwordRef.current?.value;
        const firstName = passwordRef.current?.value;
        const lastName = passwordRef.current?.value;


        await axios.post(BACKEND_URL + "/api/v1/signup", {
            username,
            password,
            email,
            firstName,
            lastName
        })
        navigate("/signin")
        alert("You have signed up!") 
    }

    return <div className="h-sreen w-screen bg-gray-200 flex jusitfy-center items-center">
        <div className="bg-white rounded-xl boder min-w-48 p-8">
            <Input reference={usernameRef} placeholder="Username"/>
            <Input reference={passwordRef} placeholder="Password"/>
            <Input reference={emailRef} placeholder="Email"/>
            <Input reference={firstNameRef} placeholder="First Name"/>
            <Input reference={lastNameRef} placeholder="Last Name"/>
            <div className="flex ustify-center pt-4">
                <Button onClick={signup} loading={false} variant="primary" text="Signup" startIcon={<></>} fullWidth={true} />
            </div>
        </div>
    </div>
}