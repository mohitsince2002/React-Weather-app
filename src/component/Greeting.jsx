import React from 'react'

const Greeting = () => {

    const currentHour = new Date().getHours(); // 0 - 23
    let greeting = "";

    if (currentHour < 12) {
        greeting = 'Good Morning'
    }

    else if (currentHour < 18) {

        greeting = 'Good Afternoon'

    }
    else {
        greeting = 'Good Evening'
    }



    return (
        <div>

            <div style={{ textAlign: "center", marginTop: "20px" }}>
                <h1>{greeting} 🌞</h1>
                <p>Current Time: {new Date().toLocaleTimeString()}</p>
            </div>
            



        </div>
    )
}

export default Greeting
