const { DateTime } = require("luxon");

let sentAlerts = [];


function checkAlerts(events) {

    const now = DateTime.now()
        .setZone("Europe/Kyiv");


    const alerts = [];


    events.forEach(event => {

        const eventTime = DateTime.fromFormat(
            `${event.date} ${event.time}`,
            "ccc MMM d h:mma",
            {
                zone: "America/New_York"
            }
        ).setZone("Europe/Kyiv");


        const diff = eventTime.diff(
            now,
            "minutes"
        ).minutes;


        const id = event.event + event.time;


       /* if (
            diff > 14 &&
            diff <= 15 &&
            !sentAlerts.includes(id)
        ) {

            alerts.push(event);
            sentAlerts.push(id);

        } */

        if (!sentAlerts.includes(id)) {
            alerts.push(event);
            sentAlerts.push(id);
        }

    });


    return alerts;

}


module.exports = checkAlerts;