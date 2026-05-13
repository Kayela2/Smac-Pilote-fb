import { useState, useEffect } from 'react'
import { useParams, Routes, Route, Navigate, useNavigate, useLocation } from 'react-router-dom'
import { projectService } from '@/services/project.service'
import { Project, ProjectStakeholders } from '@/types/models'
import Spinner from '@/components/ui/Spinner'
import ProjectInformations from './tabs/ProjectInformations'
import ProjectFinancialMonitoring from './tabs/ProjectFinancialMonitoring'
import ProjectGuarantee from './tabs/ProjectGuarantee'
import ProjectSiteMonitoring from './tabs/ProjectSiteMonitoring'
import { formatDate } from '@/lib/utils'

type TabPath = 'informations' | 'site-monitoring' | 'financial-monitoring' | 'guarantee'

const TABS: { path: TabPath; label: string }[] = [
  { path: 'informations',         label: 'Informations' },
  { path: 'site-monitoring',      label: 'Suivi de Chantier' },
  { path: 'financial-monitoring', label: 'Suivi Financier' },
  { path: 'guarantee',            label: 'Garantie' },
]

export default function ProjectDetails() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const location = useLocation()
  const [project, setProject] = useState<Project | null>(null)
  const [stakeholders, setStakeholders] = useState<ProjectStakeholders[]>([])
  const [loading, setLoading] = useState(true)

  const activeTab = (TABS.find(t => location.pathname.endsWith(t.path))?.path ?? 'informations') as TabPath

  useEffect(() => {
    if (!id) return
    setLoading(true)
    Promise.all([projectService.getProject(id), projectService.getProjectStakeholders(id)])
      .then(([pRes, shRes]) => { setProject(pRes.data.data); setStakeholders(shRes.data.data ?? []) })
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [id])

  if (loading) return <Spinner fullScreen />
  if (!project) return <div className="section-card" style={{ color: '#6b7280' }}>Projet introuvable.</div>

  const pd = project.projectDetails

  return (
    <div style={{ padding: 0, margin: 0 }}>
      {/* ── Project Overview ── */}
      <div className="project-overview">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1rem' }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 600, color: '#1f2937', margin: 0 }}>
            {project.name}
          </h2>
          <span style={{
            fontSize: '0.85rem', fontWeight: 500, color: '#4b5563',
            backgroundColor: '#f3f4f6', padding: '0.25rem 0.75rem',
            borderRadius: '9999px', border: '1px solid #e5e7eb',
          }}>
            Adresse de correspondance : OTP {project.codeOTP ?? 'N/A'}@smac-sa.com
          </span>
        </div>

        <div className="project-overview-grid">
          <div className="project-overview-item"><label>Client:</label><span>{pd?.client ?? 'N/A'}</span></div>
          <div className="project-overview-item"><label>CLIENT Final:</label><span>{pd?.finalClient ?? 'N/A'}</span></div>
          <div className="project-overview-item"><label>Adresse:</label><span>{pd?.address ?? 'N/A'}</span></div>
          <div className="project-overview-item"><label>Contact:</label><span>{pd?.contact ?? 'N/A'}</span></div>
          <div className="project-overview-item"><label>Responsable:</label><span>{pd?.responsible ?? 'N/A'}</span></div>
          <div className="project-overview-item"><label>Archi conception:</label><span>{pd?.architecturalDesign ?? 'N/A'}</span></div>
          <div className="project-overview-item"><label>ECONOMISTE:</label><span>N/A</span></div>
          <div className="project-overview-item"><label>Entrep GENERALE:</label><span>N/A</span></div>
          <div className="project-overview-item"><label>Date de Début:</label><span>{formatDate(pd?.startDate) ?? 'N/A'}</span></div>
          <div className="project-overview-item"><label>Date Prévue de Fin:</label><span>{formatDate(pd?.expectedEndDate) ?? 'N/A'}</span></div>
          <div className="project-overview-item"><label>Date de remise offre:</label><span>{formatDate(pd?.offerSubmissionDate) ?? 'N/A'}</span></div>
          <div className="project-overview-item"><label>Heure limite de réponse:</label><span>{pd?.responseDeadline ?? 'N/A'}</span></div>
          <div className="project-overview-item"><label>Date cible travaux SMAC:</label><span>{formatDate(pd?.targetDateSMACWork) ?? 'N/A'}</span></div>
          <div className="project-overview-item"><label>Public / Privée:</label><span>{pd?.marketType ?? 'N/A'}</span></div>
          <div className="project-overview-item"><label>Neuf / Refection:</label><span>{pd?.projectType ?? 'N/A'}</span></div>
          <div className="project-overview-item"><label>Visite du site:</label><span>{pd?.siteVisit ? 'Oui' : 'Non'}</span></div>
          <div className="project-overview-item"><label>Cluster Devis:</label><span>{pd?.clusterQuote ?? 'N/A'}</span></div>
          <div className="project-overview-item"><label>Besoin pouvoir de délégation:</label><span>{pd?.needDelegatedAuthority ? 'Oui' : 'Non'}</span></div>
          <div className="project-overview-item"><label>Technicité affaire:</label><span>{pd?.technicity ?? 'N/A'}</span></div>
          <div className="project-overview-item">
            <label>Lien vers AO:</label>
            <span>
              {pd?.linkToAo
                ? <a href={pd.linkToAo} target="_blank" rel="noreferrer" style={{ color: '#a00000', textDecoration: 'none' }}>{pd.linkToAo}</a>
                : <span style={{ color: '#a00000' }}>N/A</span>
              }
            </span>
          </div>
        </div>

        <div style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid #e5e7eb' }}>
          <label style={{ fontWeight: 500, color: '#374151' }}>Descriptif Technique:</label>
          <p style={{ marginTop: '0.25rem', color: '#6b7280', margin: '0.25rem 0 0' }}>{pd?.technicalDescription ?? 'N/A'}</p>
        </div>
      </div>

      {/* ── Tabs ── */}
      <div className="project-tabs">
        {TABS.map(tab => (
          <button
            key={tab.path}
            className={`project-tab${activeTab === tab.path ? ' active' : ''}`}
            onClick={() => navigate(tab.path)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* ── Tab Content ── */}
      <Routes>
        <Route index element={<Navigate to="informations" replace />} />
        <Route path="informations"         element={<ProjectInformations project={project} stakeholders={stakeholders} />} />
        <Route path="site-monitoring"      element={<ProjectSiteMonitoring project={project} />} />
        <Route path="financial-monitoring" element={<ProjectFinancialMonitoring project={project} />} />
        <Route path="guarantee"            element={<ProjectGuarantee project={project} />} />
      </Routes>
    </div>
  )
}
