// Start coding here
/** @jsxImportSource @emotion/react */
import { css } from '@emotion/react';

function Button({text,variant = "primary"}) {
    return ( <button 
        css={css`
        width: 171.19px;
        height: 50px;
        font-size: 16px
        border-radius: 4px;
        padding: 0 16px;
        background-color: ${variant === "primary" ? "#4CAF50" : variant === "secondary" ? "#07A4E8" : "#ffffff"};
        `}>
            {text}
    </button>
    )
}

export default Button;