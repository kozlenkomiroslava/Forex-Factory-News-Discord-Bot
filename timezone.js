const { DateTime } = require("luxon");


function convertToKyiv(event) {

    const dateTime = DateTime.fromFormat(
        `${event.date} ${event.time}`,
        "ccc MMM d h:mma",
        {
            zone: "America/New_York"
        }
    );


    return dateTime.setZone("Europe/Kyiv")
        .toFormat("HH:mm");
}


module.exports = convertToKyiv;