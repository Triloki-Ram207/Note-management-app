export function formateDate(newDate) {
  const [day, month, year] = newDate.split('/');
  const isoDate = `${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`;
  const date = new Date(isoDate);

  const formatted = date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  return formatted;
}

export function formateTime(newTime) {
  if (newTime) {
    const rawTime = newTime.trim();
    // console.log(typeof(rawTime));
    const date = new Date(`1970-01-01 ${rawTime}`);

    const formatted = date.toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });

    // console.log(formatted);
    return formatted;
  }
}
