import { Project, ProjectStakeholders } from '@/types/models'

interface Props { project: Project; stakeholders: ProjectStakeholders[] }

export default function ProjectInformations({ project, stakeholders }: Props) {
  return (
    <div className="project-tab-content" id="tab-content-informations">

      <div className="section-card">
        <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '1rem' }}>Informations Générales</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
          <ReadonlyField label="Nom du Projet"   value={project.name} />
          <ReadonlyField label="Code OTP"         value={project.codeOTP} />
          <ReadonlyField label="Client"           value={project.client} />
          <ReadonlyField label="Adresse"          value={project.address} />
        </div>
      </div>

      <div className="section-card">
        <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '1rem' }}>Intervenants du Projet</h3>
        {stakeholders.length === 0 ? (
          <p style={{ color: '#6b7280' }}>Aucun intervenant disponible pour ce projet.</p>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
            {stakeholders.map(sh => (
              <div key={sh.numSAP} style={{ backgroundColor: '#f9fafb', padding: '1rem', borderRadius: '0.5rem', border: '1px solid #e5e7eb' }}>
                <h4 style={{ fontWeight: 600, fontSize: '1rem', color: '#7f1d1d', borderBottom: '1px solid #e5e7eb', paddingBottom: '0.5rem', marginBottom: '0.75rem' }}>
                  {sh.typePole}
                </h4>
                <div style={{ fontSize: '0.875rem', color: '#374151', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                  <p><strong style={{ fontWeight: 500, color: '#1f2937', display: 'inline-block', width: '6rem' }}>N° SAP:</strong> {sh.numSAP}</p>
                  <p><strong style={{ fontWeight: 500, color: '#1f2937', display: 'inline-block', width: '6rem' }}>NOM:</strong> {sh.fullName}</p>
                  <p><strong style={{ fontWeight: 500, color: '#1f2937', display: 'inline-block', width: '6rem' }}>MAIL:</strong> {sh.mail}</p>
                  <p><strong style={{ fontWeight: 500, color: '#1f2937', display: 'inline-block', width: '6rem' }}>TEL:</strong> {sh.phone}</p>
                  <p><strong style={{ fontWeight: 500, color: '#1f2937', display: 'inline-block', width: '6rem' }}>ADRESSE:</strong> {sh.address}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

function ReadonlyField({ label, value }: { label: string; value: string | number | null | undefined }) {
  return (
    <div>
      <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, color: '#374151', marginBottom: '0.25rem' }}>{label}</label>
      <input
        type="text"
        readOnly
        value={value ?? ''}
        style={{ width: '100%', padding: '0.5rem', border: '1px solid #d1d5db', borderRadius: '0.375rem', backgroundColor: '#f9fafb', fontSize: '0.9rem', color: '#1f2937', boxSizing: 'border-box' }}
      />
    </div>
  )
}
