import React from 'react';
import "./App.css";
import visa from "./assets/images/visa.png";
import master from "./assets/images/master.png";


function cardType(type) {
    if (type === "Visa") {
        return <img src={visa} alt={"Visa"} />;
    } else if (type === "Master Card") {
        return <img src={master} alt={"Master Card"} />;
    }
}

const CreditCard = ({ type, number, expirationMonth, expirationYear, bank, owner, bgColor, color }) => {
    
    const hiddenNumber = "••••  ••••  ••••  " + number.slice(-4);

    return(
        <>
            <div style={{display: 'flex'}}>
                <div className="Card" style={{backgroundColor: bgColor}}>
                    <div className="cardTypeImage">
                        {cardType(type)}
                    </div>

                    <div className="CardNumber" style={{color: color}}>{hiddenNumber}</div>
                    <div style={{textAlign: 'left'}}>
                        <div className="CardExpiration" style={{color: color}}>Expires {expirationMonth}/{expirationYear}   {bank}</div>
                        <div className="CardOwner" style={{color: color}}>{owner}</div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default CreditCard;