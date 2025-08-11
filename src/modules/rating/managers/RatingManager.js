
export const getAllowScore = (data) => {
  return data && data.allow_score ? data.allow_score : false;
};

export const getAllowTextAnswer = (data) => {
  return data && data.allow_text_answer ? data.allow_text_answer : false;
};

export const getComment = (data) => {
  return data && data.comment ? data.comment : '';
};

export const getEmployeeId = (data) => {
  return data && data.employee_id ? data.employee_id : '';
};

export const getEmployeeName = (data) => {
  return data && data.employee_name ? data.employee_name : '';
};

export const getQuestionText = (data) => {
  return data && data.question_text ? data.question_text : '';
};

export const getId = (data) => {
  return data && data.id ? data.id : '';
};

export const getIcon = (data) => {
  return data && data.icon ? data.icon : '';
};

export const getImageEmployee = (data) => {
  return data && data.section_employee_image ? data.section_employee_image : '';
};

export const getQuestion = (data) => {
  return data && data.question ? data.question : '';
};

export const getSectionId = (data) => {
  return data && data.section_id ? data.section_id : '';
};

export const getRate = (data) => {
  return data && data.rate ? data.rate : "";
};

export const getRequiredQuestion = (data) => {
  return data && data.required_question ? data.required_question : "";
};
