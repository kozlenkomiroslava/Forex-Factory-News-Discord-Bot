const convertToKyiv = require("./timezone");


const flags = {
    USD: "🇺🇸",
    EUR: "🇪🇺",
    GBP: "🇬🇧",
    JPY: "🇯🇵",
    CAD: "🇨🇦"
};


function createNewsMessage(events) {

    let message = "";


    events.forEach(event => {

        message +=
        `**🚨 High Impact | ${flags[event.currency] || ""} ${event.currency}**\n` +
        `📌 ${event.event}\n` +
        `🕒 ${convertToKyiv(event)} (Kyiv)\n\n`;

    });


    return message;
}


module.exports = createNewsMessage;