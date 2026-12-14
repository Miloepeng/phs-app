import { apiGet } from '../apiClient'

export function getPatientStationSummary(patientId) {
  return apiGet(`/patients/${encodeURIComponent(patientId)}/station-summary`)
}

export function getPatientStationEligibility(patientId) {
  return apiGet(`/patients/${encodeURIComponent(patientId)}/station-eligibility`)
}
