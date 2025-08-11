
export const getSectionId = (data) => {
  return data && data.section_id ? data.section_id : '';
};

export const getTurnValue = (data) => {
  return data && data.turn_value ? data.turn_value : 0;
};

export const getTurnUser = (data) => {
  return data && data.user_turn_value ? data.user_turn_value : null;
};
