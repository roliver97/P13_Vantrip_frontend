import {
  getCampers,
  updateCamperStatusService
} from '../../../../services/campers/campersService'
import { CampersList } from '../../../../components/ui/campers/CampersList/CampersList'
import { ManageResourceStatus } from '../../../../components/ui/admin/ManageResourceStatus/ManageResourceStatus'

const FILTERS = [
  'pending',
  'rejected',
  'workshop',
  'discontinued',
  'approved',
  'all'
]

export const ManageCampersStatus = () => (
  <ManageResourceStatus
    filters={FILTERS}
    i18nPrefix='pages.manager.campers'
    fetchItems={(token) => getCampers({}, token)}
    extractItems={(data) => data?.campers}
    updateStatus={updateCamperStatusService}
    renderList={({ items, onStatusChange, t }) => (
      <CampersList
        campers={items}
        title={t('pages.manager.campers.list.title')}
        emptyMessage={t('pages.manager.campers.list.emptyMessage')}
        showManageStatus={true}
        onStatusChange={onStatusChange}
      />
    )}
  />
)
