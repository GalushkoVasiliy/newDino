import * as Types from './Types';
import {typeFilter} from '../filters/Atribute';

const INITIAL_STATE = {
  dataDigitalTickets: [],
  dataDigitalTicketsDates: [],
  error: '',
  isLoading: false,
  isLoadingReOrder: false,
  showInfo: true,
  selectShop: null
};

export default (state = INITIAL_STATE, action) => {

  let dataDigitalTicketsDates = []

  switch (action.type) {

    case Types.CLEAR_DATA_DIGITAL_TICKET:
      return { ...INITIAL_STATE, showInfo: state.showInfo};

    /** DIGITAL TICKET **/
    case Types.GET_DIGITAL_TICKETS_FAILED:
      return { ...state, error: action.payload };

    case Types.GET_DIGITAL_TICKETS_SUCCESS:
      let monthsExists = true;
      let yearExists = true;

      dataDigitalTicketsDates = state.dataDigitalTicketsDates.map((item) => {
        if (action.payload.year === item.year) {
          item.months = item.months.map((itemMonths) => {
            yearExists = false;
            if (action.payload.months === itemMonths.months) {
              monthsExists = false;
              return {
                ...itemMonths,
                isLoading: false,
                isLoaded: true,
                isOpen: action.payload.showTab,
                dataOrders: action.payload.response.digital_tickets,
              }
            }
            return itemMonths
          })
          return item
        }
        return item
      })

      if (monthsExists && yearExists){
        dataDigitalTicketsDates = state.dataDigitalTicketsDates.slice()
        dataDigitalTicketsDates.push({
          months: [{
            months: action.payload.months,
            isLoading: false,
            isOpen: false,
            isLoaded: false,
            dataOrders: action.payload.response.digital_tickets,
          }],
          year: action.payload.year
        })
      }

      if (monthsExists && yearExists === false){
        dataDigitalTicketsDates = state.dataDigitalTicketsDates.map((item) => {
          if (action.payload.year === item.year) {
             item.months.unshift({
                months: action.payload.months,
                isLoading: false,
                isOpen: false,
                isLoaded: false,
                dataOrders: action.payload.response.digital_tickets,
              }
            )
          }
          return item
        })
      }

      return { ...state, dataDigitalTicketsDates: dataDigitalTicketsDates};

    case Types.GET_DIGITAL_TICKETS_DATE_SUCCESS:
      let dataDigitalTicketsYears = []
      let months = []
      let monthsObject = []


      action.payload.digital_tickets_dates.map((item) => {
        monthsObject = []

        months = item.months.split(",")

        months.map((itemMonths) => {
          monthsObject.push({
            months: itemMonths,
            isLoading: false,
            isOpen: false,
            isLoaded: false,
            dataOrders: []
          })
        })

        item.months = monthsObject.slice()

        dataDigitalTicketsYears.push(item)
      })

      return {
        ...state,
        dataDigitalTicketsDates: dataDigitalTicketsYears
      };


    case Types.GET_DIGITAL_TICKET_BY_ID_FAILED:
      return { ...state, error: action.payload };

    case Types.GET_DIGITAL_TICKET_BY_ID_SUCCESS:
      return { ...state, selectShop: action.payload };


    case Types.POST_DIGITAL_TICKET_ADD_FAILED:
      return { ...state, error: action.payload };

    case Types.POST_DIGITAL_TICKET_ADD_SUCCESS:
      return { ...state };


    /** UPDATE STATE **/
    case Types.SET_LOADING_DIGITAL_TICKET:
      return { ...state, [action.payload.prop]: action.payload.value };

    case Types.SET_SELECT_SHOP:
      return { ...state, selectShop: action.payload };

    case Types.SET_SHOW_INFO:
      return { ...state, showInfo: action.payload };

    case Types.SET_DATA_DIGITAL_TICKET_YEARS:

      dataDigitalTicketsDates = state.dataDigitalTicketsDates.map((item) => {
        if (action.payload.year === item.year) {
          item.months = item.months.map((itemMonths) => {
            if (action.payload.months === itemMonths.months) {
              return {
                ...itemMonths,
                isOpen: !itemMonths.isOpen,
                isLoading: action.payload.loading
              }
            }
            return itemMonths
          })
          return item
        }
        return item
      })

      return { ...state, dataDigitalTicketsDates: dataDigitalTicketsDates };

    case Types.UPDATE_RATED:
      let newSelectShop = state.selectShop;
      state.selectShop.is_rated = true;
      return { ...state, selectShop: newSelectShop } ;

    default:
      return state;
  }
}
