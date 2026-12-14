import { apiGet } from '../apiClient'

export function getCurrentProfile() {
  return apiGet('/profile')
}

export function getProfiles() {
  return apiGet('/profiles')
}
