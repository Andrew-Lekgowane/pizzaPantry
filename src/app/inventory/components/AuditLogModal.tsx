'use client'

import { Modal } from '@/components/ui/Modal'
import useSWR from 'swr'

interface AuditLogModalProps {
  isOpen: boolean
  item: any
  onClose: () => void
}

const fetcher = (url: string) => fetch(url).then((res) => res.json())

export function AuditLogModal({ isOpen, item, onClose }: AuditLogModalProps) {
  const { data: logs = [], isLoading } = useSWR(
    isOpen ? `/api/items/${item._id}/audit` : null,
    fetcher
  )

  const getActionLabel = (action: string) => {
    const labels: any = {
      created: '✨ Created',
      updated: '✏️ Updated',
      quantity_added: '📈 Stock Added',
      quantity_removed: '📉 Stock Removed',
      deleted: '🗑️ Deleted',
    }
    return labels[action] || action
  }

  const formatDate = (date: string) => {
    return new Date(date).toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`Audit Log - ${item.name}`} size="lg">
      {isLoading ? (
        <div className="flex items-center justify-center py-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        </div>
      ) : logs.length === 0 ? (
        <div className="text-center py-8">
          <p className="text-gray-600 dark:text-gray-400">No audit logs found</p>
        </div>
      ) : (
        <div className="space-y-3">
          {logs.map((log: any) => (
            <div
              key={log._id}
              className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700"
            >
              <div className="flex items-start justify-between mb-2">
                <span className="font-semibold text-gray-900 dark:text-gray-100">
                  {getActionLabel(log.action)}
                </span>
                <span className="text-sm text-gray-500 dark:text-gray-400">
                  {formatDate(log.createdAt)}
                </span>
              </div>

              <div className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                <p>
                  By: <span className="font-medium">{log.userName || log.userId}</span>
                </p>

                {log.action === 'quantity_added' || log.action === 'quantity_removed' ? (
                  <>
                    <p>
                      Quantity: {log.previousQuantity} → {log.newQuantity} {item.unit}
                      <span className={`ml-2 font-semibold ${log.delta > 0 ? 'text-green-600' : 'text-red-600'}`}>
                        ({log.delta > 0 ? '+' : ''}{log.delta})
                      </span>
                    </p>
                    {log.notes && (
                      <p className="italic">Note: {log.notes}</p>
                    )}
                  </>
                ) : log.action === 'updated' && log.changes ? (
                  <div className="mt-2">
                    <p className="font-medium mb-1">Changes:</p>
                    <ul className="list-disc list-inside space-y-1">
                      {Object.entries(log.changes).map(([key, value]: [string, any]) => (
                        <li key={key}>
                          <span className="capitalize">{key}</span>: {value.from} → {value.to}
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : log.action === 'created' && log.newQuantity !== undefined ? (
                  <p>Initial quantity: {log.newQuantity} {item.unit}</p>
                ) : null}
              </div>
            </div>
          ))}
        </div>
      )}
    </Modal>
  )
}
