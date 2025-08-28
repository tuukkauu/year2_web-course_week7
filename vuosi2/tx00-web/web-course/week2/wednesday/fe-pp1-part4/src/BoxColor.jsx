import React from 'react';

const BoxColor = (props) => {
    const {r, g, b} = props;

    function getColorStyle(r, g, b) {
        return {
            backgroundColor: `rgb(${r}, ${g}, ${b})`
        };
    }
    
    return(
        <div>
            <div className="box">
                <p className="inside" style={getColorStyle(r, g, b)}>rgb({r}, {g}, {b})</p>
            </div>

        </div>
    );
}

export default BoxColor;