import { Project } from '@/types/models'

interface Props { project: Project }

export default function ProjectGuarantee({ project: _ }: Props) {
  return (
    <div className="project-tab-content" id="tab-content-garantie">

      {/* GPA Section */}
      <div className="section-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 600 }}>Suivi des Garanties GPA</h3>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button className="button-secondary" onClick={() => alert("Création de dossier d'expertise GPA...")}>
              Créer un dossier d'expertise
            </button>
            <button className="action-button">Ajouter un document</button>
          </div>
        </div>

        <div style={{ overflowX: 'auto', marginTop: '1.5rem' }}>
          <table className="deposit-document-table">
            <thead>
              <tr>
                <th>Nom</th>
                <th>Déposé par</th>
                <th>Date dépôt</th>
                <th>Date fin</th>
                <th>Statut</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>GPA</td>
                <td>Nader LGHACHI</td>
                <td>01/09/2026</td>
                <td>01/09/2027</td>
                <td><span className="status-badge valid">Active</span></td>
                <td><button className="action-button-small">Voir</button></td>
              </tr>
            </tbody>
          </table>
        </div>

        <div style={{ marginTop: '1.5rem', paddingTop: '1rem', borderTop: '1px solid #e5e7eb' }}>
          <h4 style={{ fontWeight: 600, color: '#374151', marginBottom: '0.5rem' }}>Dossiers d'Expertise</h4>
          <div style={{ overflowX: 'auto' }}>
            <table className="deposit-document-table">
              <thead>
                <tr>
                  <th>Réf. Dossier</th>
                  <th>Objet</th>
                  <th>Date ouverture</th>
                  <th>Expert</th>
                  <th>Statut</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td colSpan={5} style={{ textAlign: 'center', fontSize: '0.875rem', color: '#6b7280', fontStyle: 'italic', padding: '0.5rem' }}>
                    Aucun dossier d'expertise en cours
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Décennale Section */}
      <div className="section-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 600 }}>Suivi des Garanties Décennale</h3>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button className="button-secondary" onClick={() => alert("Création de dossier d'expertise Décennale...")}>
              Créer un dossier d'expertise
            </button>
            <button className="action-button">Ajouter un document</button>
          </div>
        </div>

        <div style={{ overflowX: 'auto', marginTop: '1.5rem' }}>
          <table className="deposit-document-table">
            <thead>
              <tr>
                <th>Nom</th>
                <th>Déposé par</th>
                <th>Date dépôt</th>
                <th>Date fin</th>
                <th>Statut</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Décennale</td>
                <td>-</td>
                <td>-</td>
                <td>-</td>
                <td><span className="status-badge pending">À déposer</span></td>
                <td><button className="action-button-small">Déposer</button></td>
              </tr>
            </tbody>
          </table>
        </div>

        <div style={{ marginTop: '1.5rem', paddingTop: '1rem', borderTop: '1px solid #e5e7eb' }}>
          <h4 style={{ fontWeight: 600, color: '#374151', marginBottom: '0.5rem' }}>Dossiers d'Expertise</h4>
          <div style={{ overflowX: 'auto' }}>
            <table className="deposit-document-table">
              <thead>
                <tr>
                  <th>Réf. Dossier</th>
                  <th>Objet</th>
                  <th>Date ouverture</th>
                  <th>Expert</th>
                  <th>Statut</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td colSpan={5} style={{ textAlign: 'center', fontSize: '0.875rem', color: '#6b7280', fontStyle: 'italic', padding: '0.5rem' }}>
                    Aucun dossier d'expertise en cours
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

    </div>
  )
}
