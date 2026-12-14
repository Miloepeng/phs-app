import {
  getPatient,
  getPatientNameMatches,
  getPatientNames,
  getSummaryReportData,
} from '../api/patientsApi'
import { getPatientForm } from '../api/formsApi'
import { toFormKey } from '../forms/formKeys'
import { withRetry } from '../utils/retryRequest'

function logLoadFailure(label, error) {
  console.error(`${label}:`, error)
}

export const getPatientRecordStrict = async (patientId) => {
  const res = await withRetry(() => getPatient(patientId))
  return res.data || null
}

export const getSummaryReportDataStrict = async (patientId) => {
  const res = await withRetry(() => getSummaryReportData(patientId))
  return res.data || null
}

export const getPatientNamesListStrict = async (options) => {
  const res = await withRetry(() => getPatientNames(options))
  return res.data || []
}

export const getPatientNameMatchesStrict = async (options) => {
  const res = await withRetry(() => getPatientNameMatches(options))
  return {
    data: res.data || [],
    pagination: res.pagination || null,
  }
}

export const getPatientRecord = async (patientId) => {
  try {
    return (await getPatientRecordStrict(patientId)) || {}
  } catch (error) {
    logLoadFailure(`Failed to load patient record ${patientId}`, error)
    return {}
  }
}

export const getPatientFormData = async (patientId, formCollectionOrKey) => {
  try {
    const res = await withRetry(() => getPatientForm(patientId, toFormKey(formCollectionOrKey)))
    return res.data || {}
  } catch (error) {
    logLoadFailure(
      `Failed to load form ${formCollectionOrKey} for patient ${patientId}`,
      error,
    )
    return {}
  }
}

export const getPatientFormDataStrict = async (patientId, formCollectionOrKey) => {
  const res = await withRetry(() => getPatientForm(patientId, toFormKey(formCollectionOrKey)))
  return res.data || null
}

// Compatibility aliases while form components migrate to domain names.
export const getSavedData = getPatientFormData

export const getSavedPatientData = async (patientId, resourceName) => {
  if (resourceName === 'patients') {
    return getPatientRecord(patientId)
  }

  return getPatientFormData(patientId, resourceName)
}

export const getPreRegDataByIdStrict = async (patientId, resourceName) => {
  if (resourceName === 'patients') {
    return getPatientRecordStrict(patientId)
  }

  return getPatientFormDataStrict(patientId, resourceName)
}

export const getAllPatientNamesStrict = async (resourceName, options) => {
  if (resourceName === 'patients') {
    return getPatientNamesListStrict(options)
  }

  return []
}
