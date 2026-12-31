// Calendar file with an alert exactly at midnight, India time.
module.exports = (req, res) => {
  const link = 'https://' + req.headers.host;
  res.setHeader('Content-Type', 'text/calendar; charset=utf-8');
  res.setHeader('Content-Disposition', 'inline; filename="wish.ics"');
  res.end(['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Devu//New Year//EN', 'METHOD:PUBLISH', 'BEGIN:VEVENT',
    'UID:devu-new-year-2027', 'DTSTAMP:20261231T120000Z', 'DTSTART:20261231T183000Z', 'DTEND:20261231T184500Z',
    'SUMMARY:Happy New Year\\, Devu!', 'DESCRIPTION:2027 is here. Open your wish.', 'URL:' + link,
    'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:Happy New Year\\, Devu!', 'TRIGGER:PT0S', 'END:VALARM',
    'END:VEVENT', 'END:VCALENDAR', ''].join('\r\n'));
};
