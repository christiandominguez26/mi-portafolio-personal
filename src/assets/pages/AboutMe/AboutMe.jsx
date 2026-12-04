import React from "react";
import './AboutMe.css'
import CodeEditor from "../../components/CodeEditor/CodeEditor";

const AboutMe = () => {
    return(
        <>
            <div className="container-fluid about-me-container">
                <div className="row">
                    <div className="col-7">
                        <CodeEditor />
                    </div>
                    <div className="col-5">
                        si
                    </div>
                </div>
            </div>
        </>
    );
}

export default AboutMe;