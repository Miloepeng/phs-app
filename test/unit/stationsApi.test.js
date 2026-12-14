import { beforeEach, describe, expect, it, vi } from 'vitest'
import { apiGet } from '../../src/apiClient'
import {
  getPatientStationEligibility,
  getPatientStationSummary,
} from '../../src/api/stationsApi'

vi.mock('../../src/apiClient', () => ({
  apiGet: vi.fn(),
}))

describe('stationsApi', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('gets patient station resources with encoded patient ids', () => {
    getPatientStationSummary('patient/7')
    getPatientStationEligibility('patient/7')

    expect(apiGet).toHaveBeenNthCalledWith(1, '/patients/patient%2F7/station-summary')
    expect(apiGet).toHaveBeenNthCalledWith(2, '/patients/patient%2F7/station-eligibility')
  })
})
