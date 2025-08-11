const MILLISECONDS = 1000;
const SECONDS = 60;
const MINUTES = 60;
const HOURS = 24;

export const dateDiff = ({
  previousDate = new Date(),
  currentDate = new Date(),
}) => {
  // Convert both dates to milliseconds since epoch (Jan 1, 1970)
  const milliseconds1 = previousDate.getTime();
  const milliseconds2 = currentDate.getTime();

  // Calculate the difference in milliseconds
  const differenceInMilliseconds = Math.abs(milliseconds2 - milliseconds1);

  // Convert the difference to days (1 day = 1000 milliseconds * 60 seconds * 60 minutes * 24 hours)
  const days = Math.floor(
    differenceInMilliseconds / (MILLISECONDS * SECONDS * MINUTES * HOURS),
  );

  return days;
};

export const formatDate = (dateInStringFormat = '01/01/2024 00:00') => {
  if (!dateInStringFormat) {
    return;
  }
  const [date] = dateInStringFormat.split(' ');
  const revertedDate = date.split('/').reverse().join('-');

  return revertedDate;
};
