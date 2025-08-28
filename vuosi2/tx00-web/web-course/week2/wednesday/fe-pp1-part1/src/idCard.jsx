import React from "react";

const IdCard = (props) => {
    return(
        <div className="id-card" style={{display: 'flex', }}>
            <div style={{ alignSelf: 'left', width: '50%', display: 'block', objectFit: 'cover', borderRadius: 10}}>
            <img
      src={props.picture}
      alt="A person"
      style={{ width: "150px", height: "150px", objectFit: "cover", borderRadius: "10px" }}
    />
            </div>

            <div style={{ alignSelf: 'right', width: 'auto'}}>
                <div style={{display: 'flex'}}>
                    <p style={{fontWeight: 'bold'}}>First name: </p><p> {props.firstName}</p>
                </div>
                <div style={{display: 'flex', marginRight: 5}}>
                    <p style={{fontWeight: 'bold'}}>Last name: </p><p> {props.lastName}</p>
                </div>
                <div style={{display: 'flex', marginRight: 5}}>
                    <p style={{fontWeight: 'bold'}}>Gender: </p><p> {props.gender}</p>
                </div>
                <div style={{display: 'flex', marginRight: 5}}>
                    <p style={{fontWeight: 'bold'}}>Height: </p><p> {props.height}</p>
                </div>
                <div style={{display: 'flex', marginRight: 5}}>
                    <p style={{fontWeight: 'bold'}}>Birth: </p><p> {props.birth.toDateString()}</p>
                </div>
            </div>
        </div>
    );
};

export default IdCard;