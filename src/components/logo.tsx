import React from "react";
import hero from "../assets/logo.png";

const Logo: React.FC<{size?: number}> = ({size}) => (

    <a href="/">
        <img src={hero} alt="Logo" style={{ height: size || 64 }} />
    </a>
);

export default Logo;