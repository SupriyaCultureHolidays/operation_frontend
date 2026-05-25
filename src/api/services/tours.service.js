import { apiClient } from '../client';
import { API_ENDPOINTS } from '../endpoints';

export const toursService = {
  /**
   * Get working tours with pagination
   */
  getWorkingTours: (params) => {
    return apiClient.get(API_ENDPOINTS.TOURS.GET_WORKING, { params });
  },

  /**
   * Get tour details
   */
  getTourDetails: (travId, tourDate, packgId, agentId) => {
    return apiClient.get(API_ENDPOINTS.TOURS.GET_DETAILS, {
      params: { Trav_Id: travId, TourDate: tourDate, Packgid: packgId, Agentid: agentId },
    });
  },

  /**
   * Get agent details
   */
  getAgentDetails: (travId, tourDate, packgId, agentId) => {
    return apiClient.get(API_ENDPOINTS.TOURS.GET_AGENT_DETAILS, {
      params: { Trav_Id: travId, TourDate: tourDate, Packgid: packgId, Agentid: agentId },
    });
  },

  /**
   * Get guest details
   */
  getGuests: (travId, tourDate, packgId, agentId) => {
    return apiClient.get(API_ENDPOINTS.TOURS.GET_GUESTS, {
      params: { Trav_Id: travId, TourDate: tourDate, Packgid: packgId, Agentid: agentId },
    });
  },

  /**
   * Get hotel details
   */
  getHotels: (travId, tourDate, packgId, agentId) => {
    return apiClient.get(API_ENDPOINTS.TOURS.GET_HOTELS, {
      params: { Trav_Id: travId, TourDate: tourDate, Packgid: packgId, Agentid: agentId },
    });
  },

  /**
   * Get flight details
   */
  getFlights: (travId, tourDate, packgId, agentId) => {
    return apiClient.get(API_ENDPOINTS.TOURS.GET_FLIGHTS, {
      params: { Trav_Id: travId, TourDate: tourDate, Packgid: packgId, Agentid: agentId },
    });
  },

  /**
   * Get activities
   */
  getActivities: (travId, tourDate, packgId, agentId) => {
    return apiClient.get(API_ENDPOINTS.TOURS.GET_ACTIVITIES, {
      params: { Trav_Id: travId, TourDate: tourDate, Packgid: packgId, Agentid: agentId },
    });
  },

  /**
   * Accept tour
   */
  acceptTour: (data) => {
    return apiClient.post(API_ENDPOINTS.TOURS.ACCEPT_TOUR, null, { params: data });
  },

  /**
   * Add hotel
   */
  addHotel: (data) => {
    return apiClient.post(API_ENDPOINTS.TOURS.ADD_HOTEL, null, { params: data });
  },

  /**
   * Add flight
   */
  addFlight: (data) => {
    return apiClient.post(API_ENDPOINTS.TOURS.ADD_FLIGHT, null, { params: data });
  },

  /**
   * Get progress
   */
  getProgress: (tourDate, packgId, agentId) => {
    return apiClient.get(API_ENDPOINTS.TOURS.GET_PROGRESS, {
      params: { TourDate: tourDate, Packgid: packgId, Agentid: agentId },
    });
  },

  /**
   * Get checklist details
   */
  getChecklistDetails: (tourDate, packgId, agentId) => {
    return apiClient.get(API_ENDPOINTS.TOURS.GET_CHECKLIST, {
      params: { TourDate: tourDate, PackgId: packgId, Agentid: agentId },
    });
  },

  /**
   * Get overview details
   */
  getOverviewDetails: (tourDate, packgId, agentId) => {
    return apiClient.get(API_ENDPOINTS.TOURS.GET_OVERVIEW, {
      params: { TourDate: tourDate, PackgId: packgId, Agentid: agentId },
    });
  },

  /**
   * Search tours by tour ID
   */
  searchByTourId: (tourId) => {
    return apiClient.get(API_ENDPOINTS.TOURS.SEARCH_BY_TOUR_ID, {
      params: { TourId: tourId },
    });
  },

  /**
   * Get country list
   */
  getCountries: () => {
    return apiClient.get(API_ENDPOINTS.TOURS.GET_COUNTRY);
  },

  /**
   * Get sales persons
   */
  getSalesPersons: () => {
    return apiClient.get(API_ENDPOINTS.TOURS.GET_SALES_PERSON);
  },
};
