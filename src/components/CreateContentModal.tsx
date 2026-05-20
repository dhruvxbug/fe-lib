import { useRef, useState} from "react";
import axios from "axios";
import { CrossIcon } from "../icons/CrossIcon";
import { Button } from "./Button";
import { Input } from "./Input";
import { BACKEND_URL } from "../config";

type ContentType = "youtube" | "twitter";
const YOUTUBE: ContentType = "youtube";
const TWITTER: ContentType = "twitter";

interface CreateContentModalProps {
    open: boolean;
    onClose: () => void; 
}

export function CreateContentModal({open, onClose}: CreateContentModalProps){
    const titleRef = useRef<HTMLInputElement>(null);
    const linkRef = useRef<HTMLInputElement>(null);
    const [type, setType] = useState<ContentType>("youtube");

    async function addContent(){
        const title = titleRef.current?.value;
        const link = linkRef.current?.value;

        await axios.post(`${BACKEND_URL}/api/v1/content`,{
            link,
            title,
            type
        },{
            headers:{
                "Authorization": localStorage.getIteam("token")
            }
        })

        onClose();
    }

    return <div>
        {open && <div>
            <div className="w-screen h-screen bg-slate-500 fixed top-0 left-0 opacity-60 flex justify-center">

            </div>
            <div className="w-screen h-screen fixed top-0 left-0 flex justify-center">
                <div className="flex flex-col justify-center">
                    <span className="bg-white opacity-100 p-4 rounded fixed">
                        <div className="flex justify-end">
                          <div onClick={onClose} className="cursor-pointer">
                            <CrossIcon />
                          </div>
                        </div>
                        <div>
                            <Input reference={titleRef} placeholder={"Title"}/>
                            <Input reference={linkRef} placeholder={"Link"} />
                        </div>
                        <div>
                            <h1>Type</h1>
                            <div className="flex gap-1 justify-center pb-2">
                                <Button 
                                    text="youtube" 
                                    variant={type === YOUTUBE ? "primary" : "secondary"} 
                                    onClick={() => { setType(YOUTUBE) }} 
                                    startIcon={<></>}
                                />
                                <Button 
                                    text="Twitter" 
                                    variant={type === TWITTER ? "primary" : "secondary"} 
                                    onClick={() => { setType(TWITTER) }} 
                                    startIcon={<></>}
                                />
                            </div>
                        </div>
                        <div className="flex justify-center">
                            <Button onClick={addContent} variant="primary" text="Submit" startIcon={<></>}></Button>
                        </div>
                    </span>

                </div>
            </div>
            </div>}
    </div>
}