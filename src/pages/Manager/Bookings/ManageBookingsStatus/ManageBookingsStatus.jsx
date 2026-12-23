import { ManageResourceStatus } from '../../../../components/ui/admin/ManageResourceStatus/ManageResourceStatus'
import {
  getAllBookings,
  updateBookingStatusService
} from '../../../../services/bookings/bookingsService'
import { BookingsList } from '../../../../components/ui/bookings/BookingsList/BookingsList'

const FILTERS = ['all', 'pending', 'confirmed', 'cancelled', 'rejected']

export const ManageBookingsStatus = () => (
  <ManageResourceStatus
    filters={FILTERS}
    i18nPrefix='manager.manageBookings'
    fetchItems={(token) => getAllBookings(token)}
    extractItems={(data) => data?.bookings}
    updateStatus={updateBookingStatusService}
    renderList={({ items, onStatusChange, t }) => (
      <BookingsList
        bookings={items}
        title={t('manager.manageBookings.bookingsList.title')}
        emptyMessage={t('manager.manageBookings.bookingsList.emptyMessage')}
        showManageStatus={true}
        onStatusChange={onStatusChange}
      />
    )}
  />
)
