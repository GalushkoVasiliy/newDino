import React  from 'react';
import TagsAnalytics from "./TagsAnalytics";
import Analytics from "./Analytics";
import moment from "moment";
import {getTicketEntityId} from "../../modules/digitalTicket/managers/DigitalTicketManager";




export const analytics360 = ({tag, rating, turnId, nameIslandParams,}) => async(dispatch, getState) => {

  const {id} = getState().AccessDataReducer;
  const {shop} = getState().ShopHomeReducer;


  const userId = id || null;
  const shopName = shop?.name || '' ;
  const shopId = shop?.id || '';
  const ticketId = rating;
  const timer = moment().format("DD/MM/YYYY HH:mm:ss");
  const geolocation = '';
  const turn = turnId || '';
  const nameIsland = nameIslandParams || '';

  if (tag === TagsAnalytics.AnalyticsEventPurchaseRating){
    Analytics.AnalyticsEventPurchaseRating(rating, userId, shopId, shopName, ticketId, timer)
  } else if (tag === TagsAnalytics.AnalyticsEventPurchaseRatingPushNotification){
    Analytics.AnalyticsEventPurchaseRatingPushNotification(userId, timer)
  } else if (tag === TagsAnalytics.AnalyticsEventHomeDeliveryRating){
    Analytics.AnalyticsEventHomeDeliveryRating(rating, userId, shopId, shopName, ticketId, timer)
  } else if (tag === TagsAnalytics.AnalyticsEventHomeDeliveryRatingPushNotification){
    Analytics.AnalyticsEventHomeDeliveryRatingPushNotification(userId, timer)
  } else if (tag === TagsAnalytics.AnalyticsEventPurchaseRatingView){
    Analytics.AnalyticsEventPurchaseRatingView(userId, shopId, shopName, ticketId, timer)
  } else if (tag === TagsAnalytics.AnalyticsEventHomeDeliveryView){
    Analytics.AnalyticsEventHomeDeliveryView(userId, shopId, shopName, ticketId)
  } else if (tag === TagsAnalytics.AnalyticsEventPurchaseRatingRefused){
    Analytics.AnalyticsEventPurchaseRatingRefused(userId, shopId, shopName, ticketId)
  } else if (tag === TagsAnalytics.AnalyticsEventHomeDeliveryRefused){
    Analytics.AnalyticsEventHomeDeliveryRefused(userId, shopId, shopName, ticketId)
  } else if (tag === TagsAnalytics.AnalyticsEventDigitalTicketQrClick){
    Analytics.AnalyticsEventDigitalTicketQrClick(userId, shopId, shopName)
  } else if (tag === TagsAnalytics.AnalyticsEventDigitalTicket){
    Analytics.AnalyticsEventDigitalTicket(userId, shopId, shopName, ticketId)
  } else if (tag === TagsAnalytics.AnalyticsEventDinoTurn){
    Analytics.AnalyticsEventDinoTurn(turn, userId, shopId, shopName, geolocation, timer)
  } else if (tag === TagsAnalytics.AnalyticsEventDinoTurnThreeTurnsLeft){
    Analytics.AnalyticsEventDinoTurnThreeTurnsLeft(turn, userId, shopId, shopName, geolocation, timer)
  } else if (tag === TagsAnalytics.AnalyticsEventBrochureAccess){
    Analytics.AnalyticsEventBrochureAccess(userId, nameIsland)
  } else if (tag === TagsAnalytics.AnalyticsEventHomeDeliverySectionAccess){
    const { itemSelect } = getState().TrackingDeliveryReducer;
    const id = itemSelect?.id || ''
    Analytics.AnalyticsEventHomeDeliverySectionAccess(userId, shopId, shopName, ticketId || id)
  } else if (tag === TagsAnalytics.AnalyticsEventHomeDeliveryMapClick){
    Analytics.AnalyticsEventHomeDeliveryMapClick(userId, shopId, shopName, ticketId)
  } else if (tag === TagsAnalytics.AnalyticsEventHomeDeliverySummaryClick){
    const { itemSelect } = getState().TrackingDeliveryReducer;
    const id = itemSelect?.id || ''
    Analytics.AnalyticsEventHomeDeliverySummaryClick(userId, shopId, shopName, id)
  } else if (tag === TagsAnalytics.AnalyticsEventRequestInvoiceClick){
    Analytics.AnalyticsEventRequestInvoiceClick(userId, shopId, shopName, ticketId)
  }
};








