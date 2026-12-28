import { ManageResourceStatus } from '../../../../components/ui/admin/ManageResourceStatus/ManageResourceStatus'
import {
  getAllBookings,
  updateBookingStatusService
} from '../../../../services/bookings/bookingsService'
import { BookingsList } from '../../../../components/ui/bookings/BookingsList/BookingsList'

const FILTERS = ['pending', 'confirmed', 'cancelled', 'rejected', 'all']

export const ManageBookingsStatus = () => (
  <ManageResourceStatus
    filters={FILTERS}
    i18nPrefix='pages.manager.bookings'
    fetchItems={(token) => getAllBookings(token)}
    extractItems={(data) => data?.bookings}
    updateStatus={updateBookingStatusService}
    renderList={({ items, onStatusChange, t }) => (
      <BookingsList
        bookings={items}
        title={t('pages.manager.bookings.list.title')}
        emptyMessage={t('pages.manager.bookings.list.emptyMessage')}
        showManageStatus={true}
        onStatusChange={onStatusChange}
      />
    )}
  />
)
