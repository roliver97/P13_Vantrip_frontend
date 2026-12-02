import { useState } from 'react'
import { CamperContext } from './CamperContext'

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
  const [currentStep, setCurrentStep] = useState(1)
  const [maxStepReached, setMaxStepReached] = useState(1)
  const [bookingData, setBookingData] = useState(initialBookingData)
  const [isBookingCompleted, setIsBookingCompleted] = useState(false)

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
