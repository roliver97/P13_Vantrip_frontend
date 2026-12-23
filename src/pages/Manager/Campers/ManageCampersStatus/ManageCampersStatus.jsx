import {
  getCampers,
  updateCamperStatusService
} from '../../../../services/campers/campersService'
import { CampersList } from '../../../../components/ui/campers/CampersList/CampersList'
import { ManageResourceStatus } from '../../../../components/ui/admin/ManageResourceStatus/ManageResourceStatus'

const FILTERS = [
  'all',
  'pending',
  'rejected',
  'workshop',
  'discontinued',
  'approved'
]

export const ManageCampersStatus = () => (
  <ManageResourceStatus
    filters={FILTERS}
    i18nPrefix='manager.manageCampers'
    fetchItems={(token) => getCampers({}, token)}
    extractItems={(data) => data?.campers}
    updateStatus={updateCamperStatusService}
    renderList={({ items, onStatusChange, t }) => (
      <CampersList
        campers={items}
        title={t('manager.manageCampers.campersList.title')}
        emptyMessage={t('manager.manageCampers.campersList.emptyMessage')}
        showManageStatus={true}
        onStatusChange={onStatusChange}
      />
    )}
  />
)
