import { Project } from '@/types/models'

interface Props { project: Project }

export default function ProjectFinancialMonitoring({ project: _ }: Props) {
  return (
    <div className="project-tab-content" id="tab-content-financier">
      <div className="section-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 600 }}>Suivi Financier de l'Affaire</h3>
          <button className="action-button">Ajouter un document</button>
        </div>
        <div className="file-explorer-container" style={{ marginTop: '1rem' }}>
          <ul className="tree">
            <li className="tree-item">
              <div className="tree-header">
                <svg className="tree-icon" style={{ width: 20, height: 20 }} fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 6a2 2 0 012-2h5l2 2h5a2 2 0 012 2v6a2 2 0 01-2 2H4a2 2 0 01-2-2V6z" />
                </svg>
                <span>Cautions</span>
              </div>
            </li>
            <li className="tree-item">
              <div className="tree-header">
                <svg className="tree-icon" style={{ width: 20, height: 20 }} fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 6a2 2 0 012-2h5l2 2h5a2 2 0 012 2v6a2 2 0 01-2 2H4a2 2 0 01-2-2V6z" />
                </svg>
                <span>Facturation client</span>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}
