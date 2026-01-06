// Start coding here
/** @jsxImportSource @emotion/react */
import { css } from '@emotion/react';
import alertIcon from '../assets/alert-circle.svg';
import warningIcon from '../assets/alert-triangle.svg';
import successIcon from '../assets/check-circle.svg';
import errorIcon from '../assets/frown.svg';

function Alert({type}) {
    const alertStyles = {
        error: {text:"This is error alert box", bgColor:"#F9C8C8", imgIcon:errorIcon},
        warning: {text:"This is warning alert box", bgColor:"#F9D9C8", imgIcon:warningIcon},
        info: {text:"This is info alert box", bgColor:"#F9EBC8", imgIcon:alertIcon},
        success: {text:"This is success alert box", bgColor:"#CEF7CD", imgIcon:successIcon}
    }
    return (
        <div 
            css={css`
            display: flex;
            align-items: center;
            gap: 16px;
            padding: 12px 16px;
            width: 650px;
            height: 76px;
            border-radius: 10px;
            background-color: ${alertStyles[type].bgColor};
            color: #444444;
            font-size: 20px;
            font-weight: 700;
            margin-top: 25px;
            `}>
                <img src={alertStyles[type].imgIcon} alt={`${type} icon`} />
                {alertStyles[type].text}
        </div>
    )
}

export default Alert;