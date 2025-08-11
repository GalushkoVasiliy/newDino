export const getElementSelect = (delivery, pickup, id, date) => {
  const data = delivery.concat(pickup);
  return data.find(function(element) {
    if (element.id === id && element.date === date){
      return element
    }
  });
};

export const getFindElement = (array, filter) => {
  const elemetSelect = array.find(function(element) {
    if (element.id === filter.id && element.date === filter.date){
      return element
    }
  });
  return elemetSelect !== undefined;
};

export const getHeaderCalendar = (data) => {
  const arrayHeader = [];
  const arrayGuideHeader = [];
  data.map(function(element) {
    if (!arrayGuideHeader.includes(element.date) && element.available){
      arrayHeader.push(element);
      arrayGuideHeader.push(element.date)
    }
  });
  return arrayHeader
};

export const getHoursCell = (data, filter) => {
  const arrayHours = [];
  data.map(function(element, index) {
    if (element.date === filter.date && element.available){
      arrayHours.push(element);
    }
  });
  return arrayHours;
};
