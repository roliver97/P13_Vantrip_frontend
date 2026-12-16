import { useState } from 'react'
import { CamperContext } from './CamperContext'
import { useAuthContext } from '../../../hooks/useAuthContext'

export const CamperProvider = ({ camper, initialFilters, children }) => {
  const initialBookingData = {
    startDate: initialFilters?.checkInFilter || null,
    endDate: initialFilters?.checkOutFilter || null,
    details: {
      camper: camper?._id,
      name: '',
      email: '',
      phone: ''
    }
  }

  const { user } = useAuthContext()

  const [currentStep, setCurrentStep] = useState(1)
  const [maxStepReached, setMaxStepReached] = useState(1)
  const [bookingData, setBookingData] = useState(initialBookingData)
  const [isBookingCompleted, setIsBookingCompleted] = useState(false)

  const ownerId = camper?.owner?._id || camper?.owner
  const isOwnCamper = Boolean(user?._id && ownerId && user._id === ownerId)

  const updateBookingData = (partialData) => {
    setBookingData((prev) => ({
      ...prev,
      ...partialData,
      details: partialData.details
        ? { ...prev.details, ...partialData.details }
        : prev.details
    }))
  }

  const goToStep = (step) => {
    setCurrentStep(step)
    setMaxStepReached((prev) => Math.max(prev, step))
  }

  const resetBookingData = () => {
    setCurrentStep(1)
    setMaxStepReached(1)
    setIsBookingCompleted(false)
    setBookingData(initialBookingData)
  }

  return (
    <CamperContext.Provider
      value={{
        camper,
        isOwnCamper,
        initialFilters,
        currentStep,
        maxStepReached,
        setCurrentStep,
        goToStep,
        bookingData,
        updateBookingData,
        resetBookingData,
        isBookingCompleted,
        setIsBookingCompleted
      }}
    >
      {children}
    </CamperContext.Provider>
  )
}
