import { ProcessStatus } from '@/types/enums'
import { getProjectIcon } from '@/types/models'

export default function StatusBadge({ status }: { status: ProcessStatus }) {
  const icon = getProjectIcon(status)
  return (
    <span className={`table-status-badge ${icon}`}>
      {status}
    </span>
  )
}
