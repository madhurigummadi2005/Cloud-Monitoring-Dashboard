const subHours = (date, hours) => new Date(date.getTime() - hours * 60 * 60 * 1000);
const subMinutes = (date, minutes) => new Date(date.getTime() - minutes * 60 * 1000);

module.exports = { subHours, subMinutes };
