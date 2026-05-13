import { useState, useEffect, useMemo } from 'react'
import { taskService } from '@/services/task.service'
import { Task } from '@/types/models'
import { compare, formatDate } from '@/lib/utils'
import StatusBadge from '@/components/ui/StatusBadge'
import Spinner from '@/components/ui/Spinner'

type SortKey = 'site' | 'anomalyRef' | 'correctiveAction' | 'responsible' | 'dueDate' | 'status'
type SortDir = 'asc' | 'desc'

const COL_LABELS: Record<SortKey, string> = {
  site: 'Chantier', anomalyRef: 'Réf. Anomalie', correctiveAction: 'Action Corrective',
  responsible: 'Responsable', dueDate: 'Échéance', status: 'Statut',
}

export default function MyTasks() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [loading, setLoading] = useState(true)
  const [page, setPage] = useState(0)
  const [totalPages, setTotalPages] = useState(1)
  const [sort, setSort] = useState<{ key: SortKey; dir: SortDir }>({ key: 'dueDate', dir: 'asc' })

  const safePage = isNaN(page) ? 0 : page
  const safeTotal = isNaN(totalPages) || totalPages < 1 ? 1 : totalPages

  const loadTasks = async (p: number) => {
    setLoading(true)
    try {
      const res = await taskService.getTasks({ page: p, size: 10 })
      setTasks(res.data.data.content ?? [])
      setTotalPages(res.data.data.totalPages ?? 1)
    } catch (e) { console.error(e) }
    finally { setLoading(false) }
  }

  useEffect(() => {
    if (isNaN(page)) { setPage(0); return }
    loadTasks(page)
  }, [page])

  const sortedTasks = useMemo(() => {
    const data = [...tasks]
    return data.sort((a, b) => {
      const asc = sort.dir === 'asc'
      switch (sort.key) {
        case 'site':             return compare(a.site, b.site, asc)
        case 'anomalyRef':       return compare(a.anomalyRef, b.anomalyRef, asc)
        case 'correctiveAction': return compare(a.correctiveAction, b.correctiveAction, asc)
        case 'responsible':      return compare(a.responsible, b.responsible, asc)
        case 'dueDate':          return compare(a.dueDate, b.dueDate, asc)
        case 'status':           return compare(a.status, b.status, asc)
        default: return 0
      }
    })
  }, [tasks, sort])

  const handleSort = (key: SortKey) =>
    setSort(prev => prev.key === key ? { key, dir: prev.dir === 'asc' ? 'desc' : 'asc' } : { key, dir: 'asc' })

  return (
    <div className="main-section" id="mes-taches-section" style={{ padding: 0, margin: 0 }}>
      <div className="section-card">
        <div className="table-header">
          <h3>Synthèse des actions Correctives</h3>
          <nav className="pagination-container">
            <button className="page-btn double-chevron" title="Premier" onClick={() => setPage(0)} disabled={safePage === 0}>
              <svg className="chevron" viewBox="0 0 20 20"><path d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" /></svg>
              <svg className="chevron" viewBox="0 0 20 20"><path d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" /></svg>
            </button>
            <button className="page-btn" title="Précédent" onClick={() => setPage(Math.max(0, safePage - 1))} disabled={safePage === 0}>
              <svg className="chevron" viewBox="0 0 20 20"><path d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" /></svg>
            </button>
            <div style={{ display: 'flex', gap: 8 }}>{safePage + 1} / {safeTotal}</div>
            <button className="page-btn" title="Suivant" onClick={() => setPage(Math.min(safeTotal - 1, safePage + 1))} disabled={safePage >= safeTotal - 1}>
              <svg className="chevron" viewBox="0 0 20 20"><path d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" /></svg>
            </button>
            <button className="page-btn double-chevron" title="Dernier" onClick={() => setPage(safeTotal - 1)} disabled={safePage >= safeTotal - 1}>
              <svg className="chevron" viewBox="0 0 20 20"><path d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" /></svg>
              <svg className="chevron" viewBox="0 0 20 20"><path d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" /></svg>
            </button>
          </nav>
        </div>

        <div style={{ position: 'relative', overflowX: 'auto' }}>
          {loading && (
            <div style={{
              position: 'absolute', inset: 0, zIndex: 10,
              backgroundColor: 'rgba(255,255,255,0.7)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              borderRadius: 8,
            }}>
              <Spinner />
            </div>
          )}
          <table className="validation-table" id="table-mes-taches" style={{ opacity: loading ? 0.4 : 1, transition: 'opacity 0.2s' }}>
            <thead>
              <tr>
                {(Object.keys(COL_LABELS) as SortKey[]).map(col => (
                  <th key={col} onClick={() => handleSort(col)} style={{ cursor: 'pointer', userSelect: 'none' }}>
                    {COL_LABELS[col]}
                    {sort.key === col && <span style={{ marginLeft: 4 }}>{sort.dir === 'asc' ? '↑' : '↓'}</span>}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {sortedTasks.map(t => (
                <tr key={t.id}>
                  <td>{t.site}</td>
                  <td>{t.anomalyRef}</td>
                  <td>{t.correctiveAction}</td>
                  <td>{t.responsible}</td>
                  <td>{formatDate(t.dueDate) ?? t.dueDate}</td>
                  <td><StatusBadge status={t.status} /></td>
                </tr>
              ))}
              {sortedTasks.length === 0 && !loading && (
                <tr><td colSpan={6} style={{ textAlign: 'center', padding: '2rem', color: '#9ca3af' }}>Aucune tâche trouvée</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
