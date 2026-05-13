import { useState, useEffect, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { projectService } from '@/services/project.service'
import { Project } from '@/types/models'
import { compare, formatDate } from '@/lib/utils'
import StatusBadge from '@/components/ui/StatusBadge'
import ProgressBar from '@/components/ui/ProgressBar'
import Spinner from '@/components/ui/Spinner'

type SortKey = 'name' | 'team' | 'progress' | 'end-date' | 'status'
type SortDir = 'asc' | 'desc'

export default function Dashboard() {
  const navigate = useNavigate()
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)
  const [page, setPage] = useState(0)
  const [totalPages, setTotalPages] = useState(1)
  const [sort, setSort] = useState<{ key: SortKey; dir: SortDir }>({ key: 'name', dir: 'asc' })
  const size = 10

  const loadProjects = async (p: number) => {
    setLoading(true)
    try {
      const res = await projectService.getProjects({ page: p, size, sort: `${sort.key},${sort.dir}` })
      setProjects(res.data.data.content ?? [])
      setTotalPages(res.data.data.totalPages ?? 1)
    } catch (e) {
      console.error(e)
    } finally {
      setLoading(false)
    }
  }

  const safePage = isNaN(page) ? 0 : page
  const safeTotal = isNaN(totalPages) || totalPages < 1 ? 1 : totalPages

  useEffect(() => {
    if (isNaN(page)) { setPage(0); return }
    loadProjects(page)
  }, [page, sort.key])

  const sortedProjects = useMemo(() => {
    const data = [...projects]
    return data.sort((a, b) => {
      const isAsc = sort.dir === 'asc'
      switch (sort.key) {
        case 'name':     return compare(a.name ?? '', b.name ?? '', isAsc)
        case 'team':     return compare(a.team ?? '', b.team ?? '', isAsc)
        case 'progress': return compare(a.progress ?? 0, b.progress ?? 0, isAsc)
        case 'end-date': return compare(a.projectDetails?.expectedEndDate ?? '', b.projectDetails?.expectedEndDate ?? '', isAsc)
        case 'status':   return compare(a.status, b.status, isAsc)
        default: return 0
      }
    })
  }, [projects, sort])

  const handleSort = (key: SortKey) => {
    setSort(prev => prev.key === key ? { key, dir: prev.dir === 'asc' ? 'desc' : 'asc' } : { key, dir: 'asc' })
  }

  const colLabel: Record<SortKey, string> = {
    name: 'Projet', team: 'Équipe', progress: 'Progression',
    'end-date': 'Date Prévue de Fin', status: 'Statut',
  }

  return (
    <div className="main-section" id="dashboard-section" style={{ padding: 0, margin: 0 }}>

      {/* ── Summary Cards ── */}
      <div className="summary-cards">
        <div className="summary-card">
          <div className="summary-card-icon tasks">
            <svg fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <div className="summary-card-info"><h4>12</h4><p>Non-conformité</p></div>
        </div>
        <div className="summary-card">
          <div className="summary-card-icon pending">
            <svg fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div className="summary-card-info"><h4>5</h4><p>Relances en attente</p></div>
        </div>
        <div className="summary-card">
          <div className="summary-card-icon finished">
            <svg fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div className="summary-card-info"><h4>8</h4><p>Projets terminés</p></div>
        </div>
        <div className="summary-card">
          <div className="summary-card-icon notifications">
            <svg fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75v-.7V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0" />
            </svg>
          </div>
          <div className="summary-card-info"><h4>3</h4><p>Notifications</p></div>
        </div>
      </div>

      {/* ── Table ── */}
      <div className="table-container">
        <div className="table-header">
          <h3>Projets Actifs</h3>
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

        <div style={{ position: 'relative' }}>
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
          <table className="project-table" style={{ opacity: loading ? 0.4 : 1, transition: 'opacity 0.2s' }}>
            <thead>
              <tr>
                {(['name', 'team', 'progress', 'end-date', 'status'] as SortKey[]).map(col => (
                  <th key={col} onClick={() => handleSort(col)} style={{ cursor: 'pointer', userSelect: 'none' }}>
                    {colLabel[col]}
                    <span style={{ marginLeft: 4, color: '#9ca3af' }}>
                      {sort.key === col ? (sort.dir === 'asc' ? '↑' : '↓') : ''}
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {sortedProjects.map(p => (
                <tr key={p.id} onClick={() => navigate(`/project-details/${p.id}`)} data-project-id={p.id}>
                  <td style={{ width: '25%' }}>{p.name}</td>
                  <td style={{ width: '20%' }}>{p.team}</td>
                  <td>
                    <ProgressBar value={p.progress} />
                  </td>
                  <td style={{ width: '15%', maxWidth: 200 }}>{formatDate(p.projectDetails?.expectedEndDate) ?? 'N/A'}</td>
                  <td style={{ width: 175 }}><StatusBadge status={p.status} /></td>
                </tr>
              ))}
              {sortedProjects.length === 0 && !loading && (
                <tr><td colSpan={5} style={{ textAlign: 'center', padding: '2rem', color: '#9ca3af' }}>Aucun projet trouvé</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
