require("dotenv").config();


async function getAnnouncements() {

    const response = await fetch(
        "https://api.forex-calendar.pro/api/announcements",
        {
            headers: {
                "X-API-Key": process.env.FOREX_API_KEY
            }
        }
    );


    const data = await response.json();

    const currencies = [
        "USD","EUR","GBP","JPY","CAD"
    ];


    const today = new Date();

    const todayMonth = today.toLocaleString("en-US", {
        month: "short"
    });

    const todayDay = today.getDate();

    const events = data.events.filter(event => {

        const parts = event.date.split(" ");

        const eventMonth = parts[1];
        const eventDay = Number(parts[2]);


        return (
            eventMonth === todayMonth &&
            eventDay === todayDay &&
            event.impact === "high" &&
            currencies.includes(event.currency)
        );

    });

    console.log("FILTERED EVENTS:", events);

    return events;

}


module.exports = {
    getAnnouncements
};