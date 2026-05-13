import { useState } from 'react'
import React from 'react'
import { Project } from '@/types/models'

interface Props { project: Project }

const PHASES = [
  { id: 1, label: 'TRANSFERT' },
  { id: 2, label: 'ÉTUDE EXE' },
  { id: 3, label: 'VISAS' },
  { id: 4, label: 'BTE' },
  { id: 5, label: 'PRÉPARATION' },
  { id: 6, label: 'LANCEMENT TRAVAUX' },
  { id: 7, label: 'SUIVI EXE' },
  { id: 8, label: 'RÉCEPTION TRAVAUX' },
  { id: 9, label: 'CLÔTURE AFFAIRE' },
]

export default function ProjectSiteMonitoring({ project: _ }: Props) {
  const [phase, setPhase] = useState(1)

  return (
    <div className="project-tab-content" id="tab-content-chantier">
      {/* ── Phase Navigation ── */}
      <div className="phase-navigation">
        {PHASES.map((p, idx) => (
          <React.Fragment key={p.id}>
            <div
              className={`phase-step${phase === p.id ? ' active' : ''}${phase > p.id ? ' completed' : ''}`}
              data-phase={p.label.toLowerCase().replace(/ /g, '-')}
              onClick={() => setPhase(p.id)}
            >
              <div className="phase-step-icon">{phase > p.id ? '✓' : p.id}</div>
              <div className="phase-step-text">{p.label}</div>
            </div>
            {idx < PHASES.length - 1 && (
              <button
                onClick={() => setPhase(Math.min(p.id + 1, 9))}
                style={{
                  background: 'none', border: 'none', cursor: 'pointer',
                  padding: '0', flexShrink: 0,
                  display: 'flex', alignItems: 'center',
                }}
                title="Étape suivante"
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="20" height="20" fill="#d1d5db">
                  <path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z" />
                </svg>
              </button>
            )}
          </React.Fragment>
        ))}
      </div>

      {/* ── Phase Content ── */}
      <PhaseContent phase={phase} />
    </div>
  )
}

/* ── Shared helpers ── */

type DocRow = { name: string; by: string; date: string; status: string }

function DocTable({ rows }: { rows: DocRow[] }) {
  return (
    <div style={{ overflowX: 'auto', marginTop: '1.5rem' }}>
      <table className="deposit-document-table">
        <thead>
          <tr>
            <th>Nom du document</th><th>Déposé par</th>
            <th>Date de dépôt</th><th>Statut</th><th>Action</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => {
            const isValid = /valid|déposé|reçu/i.test(r.status)
            return (
              <tr key={i}>
                <td>{r.name}</td>
                <td>{r.by}</td>
                <td>{r.date}</td>
                <td><span className={`status-badge ${isValid ? 'valid' : 'pending'}`}>{r.status}</span></td>
                <td><button className="action-button-small">Voir</button></td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

const AddDocBtn = () => <button className="action-button open-modal-button">Ajouter un document</button>

/* ── Phase content dispatcher ── */

function PhaseContent({ phase }: { phase: number }) {
  switch (phase) {
    case 1:  return <Phase1 />
    case 2:  return <Phase2 />
    case 3:  return <Phase3 />
    case 4:  return <BteContent />
    case 5:  return <Phase5 />
    case 6:  return <Phase6 />
    case 7:  return <Phase7 />
    case 8:  return <Phase8 />
    case 9:  return <Phase9 />
    default: return null
  }
}

/* ── Phase 1: TRANSFERT ── */
function Phase1() {
  return (
    <div className="phase-content" id="phase-content-transfert">
      <div className="section-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 600 }}>TRANSFERT D'AFFAIRES</h3>
          <AddDocBtn />
        </div>
        <div style={{ marginTop: '1.5rem', padding: '1rem', border: '1px solid #d1d5db', borderRadius: '0.5rem', backgroundColor: 'white' }}>
          <h4 style={{ fontWeight: 600, color: '#374151', marginBottom: '0.75rem' }}>Documents transférés du DSA</h4>
          <div style={{ overflowX: 'auto', marginTop: '1rem' }}>
            <table className="dsa-document-table">
              <thead>
                <tr>
                  <th>Nom du document</th><th>Caractère</th>
                  <th>Statut</th><th>Date de Dépôt</th><th>Action</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Dossier initial</td>
                  <td>
                    <select style={{ width: '100%', padding: '0.375rem 0.5rem', border: '1px solid #d1d5db', borderRadius: '0.375rem', backgroundColor: 'white', fontSize: '0.875rem' }}>
                      <option value="obligatoire">Obligatoire</option>
                      <option value="optionnel">Optionnel</option>
                    </select>
                  </td>
                  <td><span className="status-badge valid">Déposé</span></td>
                  <td>20/07/2025</td>
                  <td><button className="action-button-small">Voir</button></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div className="section-card">
        <h3 style={{ fontSize: '1.25rem', fontWeight: 600 }}>Définition des pièces OBLIGATOIRES</h3>
        <div className="document-checklist-container">
          <ChecklistGroup title="ÉTUDE D'EXÉCUTION" items={["Ordre de fabrication / nomenclature", "Descentes de charge", "Sous-traitance (dossier, demande, devis...)", "Formulaire Demande d'agrément + générer avenant", "Calepinages", "Gestion des accès (identifiants, demande de badge...)"]} />
          <ChecklistGroup title="PRÉPARATION DE CHANTIER CDT" items={["Plan de prévention", "APRI", "Notice EPI", "DT/DICT", "PAQ / SOGED", "Etat des lieux (= reportage photos)"]} />
          <ChecklistGroup title="LANCEMENT DE TRAVAUX" items={["PV de réception", "Plans de chantier annotés", "Planning chantier", "Planning de livraison", "Contrôle / Autocontrôle", "Planning travaux à jour", "PV de mise en eau"]} />
          <ChecklistGroup title="SUIVI DE L'EXÉCUTION" items={["Remontées de NC / aléas", "Courriers / Echanges", "Ordres de services", "Suivi des dépenses", "Gestion des stocks", "PV d'OPR"]} />
          <ChecklistGroup title="RÉCEPTION DE TRAVAUX" items={["Suivi des OPR", "Suivi des réserves MO", "Quitus", "Contrat d'entretien"]} />
          <ChecklistGroup title="CLÔTURE DE L'AFFAIRE" items={["REX", "Certificats de capacité"]} />
        </div>
      </div>
    </div>
  )
}

/* ── Phase 2: ÉTUDE EXE ── */
function Phase2() {
  const [open, setOpen] = useState(true)
  return (
    <div className="phase-content" id="phase-content-etude">
      <div className="section-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 600 }}>ÉTUDE D'EXÉCUTION</h3>
          <AddDocBtn />
        </div>
        <div style={{ marginTop: '1.5rem', padding: '1rem', border: '1px solid #d1d5db', borderRadius: '0.5rem', backgroundColor: 'white' }}>
          <h4 style={{ fontWeight: 600, color: '#374151', marginBottom: '0.75rem' }}>Documents échangés avec le BE Méthode</h4>
          <DocTable rows={[{ name: 'Plan de ferraillage - V1', by: 'Jean Dupont', date: '02/08/2025', status: 'VALIDÉ' }]} />
        </div>
      </div>

      <div className="section-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 600 }}>Gestion des Documents d'Étude</h3>
          <AddDocBtn />
        </div>
        <div className="file-explorer-container">
          <ul className="tree">
            <li className={`tree-item${open ? ' open' : ''}`}>
              <div className="tree-header" onClick={() => setOpen(o => !o)}>
                <svg className="tree-toggle" style={{ width: '1rem', height: '1rem', marginRight: '0.5rem', transition: 'transform 0.2s', transform: open ? 'rotate(90deg)' : 'none' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path d="M9 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} />
                </svg>
                <svg className="tree-icon" style={{ width: '1.25rem', height: '1.25rem', marginRight: '0.5rem', color: '#f59e0b' }} fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 6a2 2 0 012-2h5l2 2h5a2 2 0 012 2v6a2 2 0 01-2 2H4a2 2 0 01-2-2V6z" />
                </svg>
                <span>Plans d'Exécution</span>
              </div>
              {open && <ul className="tree-nested" style={{ listStyle: 'none', paddingLeft: '1.75rem', marginLeft: '0.75rem', borderLeft: '1px solid #e5e7eb' }} />}
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}

/* ── Phase 3: VISAS ── */
function Phase3() {
  return (
    <div className="phase-content" id="phase-content-suivi-visas">
      <div className="section-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 600 }}>Tableau de suivi des visas</h3>
          <AddDocBtn />
        </div>
        <div style={{ overflowX: 'auto', marginTop: '1rem' }}>
          <table className="validation-table">
            <thead><tr><th>Document</th><th>Statut Général</th><th>Prochaine Échéance</th></tr></thead>
            <tbody>
              <tr>
                <td>Plans Structure R+1</td>
                <td><span className="status-badge in-progress">En cours</span></td>
                <td>10/09/2025</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
      <div className="section-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 600 }}>Visas</h3>
          <AddDocBtn />
        </div>
        <div style={{ overflowX: 'auto', marginTop: '1rem' }}>
          <table className="validation-table">
            <thead><tr><th>Nom du document</th><th>Statut</th><th>Validateur</th><th>Dernière MàJ</th><th>Action</th></tr></thead>
            <tbody>
              <tr>
                <td>Note de calcul thermique</td>
                <td><span className="status-badge pending">À valider</span></td>
                <td>Bureau de Contrôle</td>
                <td>01/09/2025</td>
                <td><button className="action-button-small">Relancer</button></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

/* ── Phase 4: BTE ── */
function BteContent() {
  const budgetRows = [
    { label: "ST MOYEN",          bte: '15,000.00', pct_bte: '15.0%', real: '16,500.00', pct_real: '16.5%', devis: '14,000.00', pct_devis: '14.0%', ecart: '-1,500.00 €', pct_ecart: '-1.5%' },
    { label: "ST COMPETENCE",     bte: '10,000.00', pct_bte: '10.0%', real: '9,500.00',  pct_real: '9.5%',  devis: '11,000.00', pct_devis: '11.0%', ecart: '500.00 €',   pct_ecart: '0.5%'  },
    { label: "MAIN D'OEUVRE",     bte: '25,000.00', pct_bte: '25.0%', real: '26,000.00', pct_real: '26.0%', devis: '25,000.00', pct_devis: '25.0%', ecart: '-1,000.00 €', pct_ecart: '-1.0%' },
    { label: "FOURNITURES",       bte: '30,000.00', pct_bte: '30.0%', real: '29,000.00', pct_real: '29.0%', devis: '32,000.00', pct_devis: '32.0%', ecart: '1,000.00 €',  pct_ecart: '1.0%'  },
    { label: "MATERIEL",          bte: '5,000.00',  pct_bte: '5.0%',  real: '5,500.00',  pct_real: '5.5%',  devis: '5,000.00',  pct_devis: '5.0%',  ecart: '-500.00 €',  pct_ecart: '-0.5%' },
    { label: "ETUDES TECHNIQUES", bte: '2,000.00',  pct_bte: '2.0%',  real: '2,000.00',  pct_real: '2.0%',  devis: '2,000.00',  pct_devis: '2.0%',  ecart: '0.00 €',     pct_ecart: '0.0%'  },
    { label: "AUTRES DEPENSES",   bte: '1,000.00',  pct_bte: '1.0%',  real: '1,200.00',  pct_real: '1.2%',  devis: '1,000.00',  pct_devis: '1.0%',  ecart: '-200.00 €',  pct_ecart: '-0.2%' },
  ]

  return (
    <div className="phase-content" id="phase-content-bte">
      <div className="section-card" style={{ padding: '1.5rem' }}>
        <h3 style={{ fontSize: '1.25rem', fontWeight: 600, color: '#1f2937', textAlign: 'center', marginBottom: '1rem' }}>
          BUDGET TECHNIQUE D'EXÉCUTION
        </h3>

        <h4 style={{ fontSize: '1rem', fontWeight: 600, color: '#374151', marginBottom: '0.75rem', borderBottom: '1px solid #e5e7eb', paddingBottom: '0.5rem' }}>
          Répartition des dépenses
        </h4>
        <div style={{ overflowX: 'auto', marginBottom: '1.5rem' }}>
          <table className="budget-table">
            <thead>
              <tr>
                <th rowSpan={2} style={{ verticalAlign: 'bottom' }}>Postes de coûts</th>
                <th colSpan={2} style={{ textAlign: 'center' }}>BTE</th>
                <th colSpan={2} style={{ textAlign: 'center' }}>Réalisé</th>
                <th colSpan={2} style={{ textAlign: 'center' }}>Déboursé du devis commercial</th>
                <th colSpan={2} style={{ textAlign: 'center' }}>Écart (Réalisé vs BTE)</th>
              </tr>
              <tr>
                <th>Montant €</th><th>% CA</th>
                <th>Montant €</th><th>% CA</th>
                <th>Montant €</th><th>% CA</th>
                <th>Montant €</th><th>% CA</th>
              </tr>
            </thead>
            <tbody>
              {budgetRows.map(r => (
                <tr key={r.label}>
                  <td>{r.label}</td>
                  <td className="bg-input-red"><input type="text" defaultValue={r.bte} /></td>
                  <td className="calculated">{r.pct_bte}</td>
                  <td className="bg-input-yellow"><input readOnly type="text" defaultValue={r.real} /></td>
                  <td className="calculated">{r.pct_real}</td>
                  <td><input readOnly type="text" defaultValue={r.devis} /></td>
                  <td className="calculated">{r.pct_devis}</td>
                  <td className="calculated">{r.ecart}</td>
                  <td className="calculated">{r.pct_ecart}</td>
                </tr>
              ))}
            </tbody>
            <tfoot style={{ fontWeight: 700 }}>
              <tr style={{ borderTop: '2px solid #d1d5db' }}>
                <td>Total déboursé</td>
                <td className="calculated">88,000.00 €</td><td className="calculated">88.0%</td>
                <td className="calculated">89,700.00 €</td><td className="calculated">89.7%</td>
                <td className="calculated">90,000.00 €</td><td className="calculated">90.0%</td>
                <td className="calculated">-1,700.00 €</td><td className="calculated">-1.7%</td>
              </tr>
            </tfoot>
          </table>
        </div>

        <h4 style={{ fontSize: '1rem', fontWeight: 600, color: '#374151', marginBottom: '0.75rem', borderBottom: '1px solid #e5e7eb', paddingBottom: '0.5rem' }}>Marge Brute</h4>
        <div style={{ overflowX: 'auto', marginBottom: '1.5rem' }}>
          <table className="budget-table">
            <thead>
              <tr>
                <th></th>
                <th style={{ textAlign: 'center' }}>BTE</th>
                <th style={{ textAlign: 'center' }}>Réalisé</th>
                <th style={{ textAlign: 'center' }}>Devis Commercial</th>
                <th style={{ textAlign: 'center' }}>Écart (Réalisé vs BTE)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Prix de vente (€)</td>
                <td className="bg-input-red"><input type="text" defaultValue="100,000.00" /></td>
                <td className="bg-input-yellow"><input readOnly type="text" defaultValue="100,000.00" /></td>
                <td><input readOnly type="text" defaultValue="100,000.00" style={{ backgroundColor: '#f3f4f6' }} /></td>
                <td className="calculated" style={{ textAlign: 'center' }}>0.00 €</td>
              </tr>
              <tr>
                <td>Marge brute (€)</td>
                <td className="bg-input-yellow"><input readOnly type="text" defaultValue="12,000.00 €" /></td>
                <td className="bg-input-yellow"><input readOnly type="text" defaultValue="10,300.00 €" /></td>
                <td><input readOnly type="text" defaultValue="10,000.00 €" style={{ backgroundColor: '#f3f4f6' }} /></td>
                <td className="calculated" style={{ textAlign: 'center' }}>-1,700.00 €</td>
              </tr>
              <tr>
                <td>Marge brute (%)</td>
                <td className="bg-input-yellow"><input readOnly type="text" defaultValue="12.0%" /></td>
                <td className="bg-input-yellow"><input readOnly type="text" defaultValue="10.3%" /></td>
                <td><input readOnly type="text" defaultValue="10.0%" style={{ backgroundColor: '#f3f4f6' }} /></td>
                <td className="calculated" style={{ textAlign: 'center' }}>-1.7%</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h4 style={{ fontSize: '1rem', fontWeight: 600, color: '#374151', marginBottom: '0.75rem', borderBottom: '1px solid #e5e7eb', paddingBottom: '0.5rem' }}>Versions du BTE</h4>
        <div className="bte-versions-grid">
          <div className="bte-version-col">
            <div className="budget-form-item"><label>Montant HT du marché signé :</label><input readOnly className="bg-input-yellow" type="text" defaultValue="100,000.00 €" /></div>
            <div className="budget-form-item"><label>Marge commerciale = BUDGET INI :</label><input readOnly className="bg-input-yellow" type="text" defaultValue="10.0%" /></div>
            <div className="budget-form-item">
              <label>Elements constitutifs de la mise à jour:</label>
              <textarea rows={2} defaultValue="Ajustement main d'œuvre" style={{ padding: '0.5rem', border: '1px solid #d1d5db', borderRadius: '0.5rem', fontSize: '0.9rem', resize: 'vertical' }} />
            </div>
          </div>
          <div className="bte-version-col">
            <div className="budget-form-item"><label>Montant HT BUDGET VLD précédent :</label><input className="bg-input-red" type="text" defaultValue="88,000.00 €" /></div>
            <div className="budget-form-item"><label>Marge BUDGET VLD précédent :</label><input className="bg-input-red" type="text" defaultValue="12.0%" /></div>
          </div>
          <div className="bte-version-col">
            <div className="budget-form-item"><label>Montant HT Réalisé Final:</label><input readOnly className="bg-input-yellow" type="text" defaultValue="89,700.00 €" /></div>
            <div className="budget-form-item"><label>Marge Brute Réalisée:</label><input readOnly className="bg-input-yellow" type="text" defaultValue="10.3%" /></div>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1.5rem' }}>
          <button className="action-button">Ajouter un document</button>
          <button className="action-button">Demande de validation</button>
        </div>
      </div>

      <div className="section-card">
        <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '1rem' }}>Objectifs</h3>
        <div style={{ overflowX: 'auto' }}>
          <table className="validation-table">
            <thead><tr><th>Objectif</th><th>Tâche</th></tr></thead>
            <tbody><tr><td>Objectif 1</td><td>pose</td></tr></tbody>
          </table>
        </div>
      </div>

      <div className="section-card">
        <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '1rem' }}>Dépôt des Versions du BTE</h3>
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '1rem' }}>
          <button className="action-button">Déposer une nouvelle version</button>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table className="validation-table">
            <thead><tr><th>Version</th><th>Déposé par</th><th>Date</th><th>Statut</th><th>Action</th></tr></thead>
            <tbody><tr><td>v1.0</td><td>Nader</td><td>01/08</td><td>Validé</td><td>Voir</td></tr></tbody>
          </table>
        </div>
      </div>

      <div className="section-card">
        <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '1rem' }}>Historique des Validations</h3>
        <div style={{ overflowX: 'auto' }}>
          <table className="validation-table">
            <thead><tr><th>Version</th><th>Date</th><th>Validateur</th><th>Statut</th><th>Com</th></tr></thead>
            <tbody><tr><td>V1</td><td>01/08</td><td>Directeur</td><td>Approuvé</td><td>OK</td></tr></tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

/* ── Phase 5: PRÉPARATION (with PPSPS wizard) ── */
function Phase5() {
  return (
    <div className="phase-content" id="phase-content-preparation">
      <div className="section-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 600 }}>Suivi Documentaire du Lancement</h3>
          <AddDocBtn />
        </div>
        <DocTable rows={[{ name: 'PPSPS signé', by: 'Nader LGHACHI', date: '25/08/2025', status: 'Reçu' }]} />
      </div>
      <PpspsTool />
    </div>
  )
}

function PpspsTool() {
  const [step, setStep] = useState(1)
  const STEPS = ['1. Intervenants', '2. Secours', '3. Sécurité / Hygiène', '4. Risques', '5. Annexes']

  return (
    <div className="section-card" style={{ borderLeft: '4px solid #a00000' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h3 style={{ fontSize: '1.25rem', fontWeight: 600, color: '#1f2937' }}>Outil de Rédaction du PPSPS</h3>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button className="button-secondary">Sauvegarder brouillon</button>
          <button className="action-button">Générer PDF</button>
        </div>
      </div>

      {/* PPSPS Stepper */}
      <div className="ppsps-stepper">
        {STEPS.map((s, i) => (
          <div
            key={i}
            className={`ppsps-step-indicator${step === i + 1 ? ' active' : ''}${step > i + 1 ? ' completed' : ''}`}
            onClick={() => setStep(i + 1)}
          >
            {s}
          </div>
        ))}
      </div>

      {/* Step content */}
      {step === 1 && (
        <div>
          <h4 style={{ fontSize: '1.1rem', fontWeight: 600, color: '#374151', borderBottom: '1px solid #e5e7eb', paddingBottom: '0.5rem', marginBottom: '1rem' }}>
            Identification des Intervenants
          </h4>
          <div className="ppsps-form-grid">
            <div style={{ padding: '1rem', backgroundColor: '#f9fafb', borderRadius: '0.5rem', border: '1px solid #e5e7eb' }}>
              <h5 style={{ fontWeight: 600, color: '#a00000', marginBottom: '0.75rem', margin: '0 0 0.75rem' }}>Maître d'Ouvrage (MOA)</h5>
              <div>
                <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 500, color: '#6b7280', textTransform: 'uppercase', marginBottom: '0.25rem' }}>Raison sociale</label>
                <input type="text" defaultValue="Client Exemple S.A." style={{ width: '100%', padding: '0.5rem', border: '1px solid #d1d5db', borderRadius: '0.375rem', fontSize: '0.875rem', boxSizing: 'border-box' }} />
              </div>
            </div>
          </div>
        </div>
      )}
      {step === 2 && (
        <div>
          <h4 style={{ fontSize: '1.1rem', fontWeight: 600, color: '#374151', borderBottom: '1px solid #e5e7eb', paddingBottom: '0.5rem', marginBottom: '1rem' }}>Secours</h4>
        </div>
      )}
      {step === 3 && (
        <div>
          <h4 style={{ fontSize: '1.1rem', fontWeight: 600, color: '#374151', borderBottom: '1px solid #e5e7eb', paddingBottom: '0.5rem', marginBottom: '1rem' }}>Sécurité / Hygiène</h4>
        </div>
      )}
      {step === 4 && (
        <div>
          <h4 style={{ fontSize: '1.1rem', fontWeight: 600, color: '#374151', borderBottom: '1px solid #e5e7eb', paddingBottom: '0.5rem', marginBottom: '1rem' }}>Risques (Analyse IA)</h4>
          <div style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid #e5e7eb' }}>
            <button className="action-button-small" style={{ backgroundColor: '#0284c7', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              ✨ Synthèse IA des Risques
            </button>
          </div>
        </div>
      )}
      {step === 5 && (
        <div>
          <h4 style={{ fontSize: '1.1rem', fontWeight: 600, color: '#374151', borderBottom: '1px solid #e5e7eb', paddingBottom: '0.5rem', marginBottom: '1rem' }}>Annexes</h4>
        </div>
      )}

      {/* Navigation */}
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '2rem', paddingTop: '1rem', borderTop: '1px solid #e5e7eb' }}>
        <button
          className="button-secondary"
          style={{ visibility: step === 1 ? 'hidden' : 'visible' }}
          onClick={() => setStep(s => Math.max(1, s - 1))}
        >
          Précédent
        </button>
        <button className="action-button" onClick={() => setStep(s => Math.min(5, s + 1))}>
          Suivant
        </button>
      </div>
    </div>
  )
}

/* ── Phase 6: LANCEMENT TRAVAUX ── */
function Phase6() {
  return (
    <div className="phase-content" id="phase-content-lancement-travaux">
      {/* Document Library */}
      <div className="section-card">
        <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '0.75rem' }}>Bibliothèque de Documents pour Mobilité</h3>
        <p style={{ fontSize: '0.875rem', color: '#6b7280', marginBottom: '1rem' }}>
          Sélectionnez les documents du projet à synchroniser sur les tablettes des compagnons.
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
          {/* Security */}
          <div style={{ backgroundColor: '#fef2f2', padding: '1rem', borderRadius: '0.5rem', border: '1px solid #fecaca' }}>
            <h4 style={{ fontWeight: 700, color: '#7f1d1d', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem', margin: '0 0 0.75rem' }}>
              <svg style={{ width: '1.25rem', height: '1.25rem', flexShrink: 0 }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} />
              </svg>
              Documents de Sécurité
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.875rem', color: '#1f2937' }}>
              {[
                ['PPSPS (Dernière version)', true],
                ['Plan de Prévention', true],
                ['Fiches de Données de Sécurité (FDS)', false],
                ['Consignes d\'urgence', true],
                ['Liste SST / Sauveteurs', false],
                ['Registre de sécurité', false],
              ].map(([label, checked]) => (
                <li key={label as string} style={{ display: 'flex', alignItems: 'center' }}>
                  <input defaultChecked={!!checked} type="checkbox" style={{ marginRight: '0.5rem', accentColor: '#a00000' }} />
                  {label}
                </li>
              ))}
            </ul>
          </div>

          {/* Technical */}
          <div style={{ backgroundColor: '#eff6ff', padding: '1rem', borderRadius: '0.5rem', border: '1px solid #bfdbfe' }}>
            <h4 style={{ fontWeight: 700, color: '#1e3a8a', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem', margin: '0 0 0.75rem' }}>
              <svg style={{ width: '1.25rem', height: '1.25rem', flexShrink: 0 }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} />
              </svg>
              Documents Techniques
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.875rem', color: '#1f2937' }}>
              {[
                ['Plans d\'Exécution (Validés)', true],
                ['CCTP / Pièces écrites', false],
                ['Planning Chantier', true],
                ['DT / DICT', false],
                ['Calepinages', false],
                ['Carnet de détail', false],
              ].map(([label, checked]) => (
                <li key={label as string} style={{ display: 'flex', alignItems: 'center' }}>
                  <input defaultChecked={!!checked} type="checkbox" style={{ marginRight: '0.5rem', accentColor: '#1d4ed8' }} />
                  {label}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Fiches assignment */}
      <div className="section-card">
        <h3 style={{ fontSize: '1.1rem', fontWeight: 600, textTransform: 'uppercase', marginBottom: '1rem' }}>PRÉPARATION DE CHANTIER</h3>
        <div style={{ padding: '1rem', border: '1px solid #d1d5db', borderRadius: '0.5rem', backgroundColor: '#f9fafb' }}>
          <h4 style={{ fontWeight: 600, color: '#374151', marginBottom: '0.75rem' }}>Affecter des fiches pour la mobilité</h4>
          <div className="select-assign-section">
            <div className="select-assign-box">
              <h4>Fiches disponibles</h4>
              <div className="select-assign-list">
                {["Fiche Accueil", "Fiche Point d'Arrêt", "Fiche Autocontrôle", "Fiche APR", "Fiche Suivi"].map(f => (
                  <div key={f} className="select-assign-item">
                    <input type="checkbox" style={{ marginRight: '0.5rem', accentColor: '#a00000' }} />
                    <label>{f}</label>
                  </div>
                ))}
              </div>
            </div>
            <div className="select-assign-box">
              <h4>Fiches Affectées</h4>
              <div className="select-assign-list" />
            </div>
          </div>
          <div className="user-dropdown-container">
            <select className="user-dropdown">
              <option>Sélectionner un compagnon...</option>
              <option>Compagnon A</option>
              <option>Compagnon B</option>
            </select>
          </div>
          <div style={{ marginTop: '0.5rem' }}>
            <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#a00000', fontWeight: 500, fontSize: '0.9rem', padding: 0 }}>
              Affecter les fiches
            </button>
          </div>
        </div>
      </div>

      {/* Documents de Lancement */}
      <div className="section-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 600 }}>Documents de Lancement</h3>
          <AddDocBtn />
        </div>
        <DocTable rows={[{ name: 'Planning initial.pdf', by: 'Jean Dupont', date: '28/08/2025', status: 'Validé' }]} />
      </div>
    </div>
  )
}

/* ── Phase 7: SUIVI EXE ── */
function Phase7() {
  return (
    <div className="phase-content" id="phase-content-suivi-chantier">
      <div className="section-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 600 }}>Suivi de l'Exécution</h3>
          <AddDocBtn />
        </div>
        <DocTable rows={[{ name: 'Rapport Hebdo S35', by: 'Nader LGHACHI', date: '05/09/2025', status: 'Validé' }]} />
      </div>
    </div>
  )
}

/* ── Phase 8: RÉCEPTION TRAVAUX ── */
function Phase8() {
  return (
    <div className="phase-content" id="phase-content-reception">
      <div className="section-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 600 }}>Suivi des Documents de Réception</h3>
          <AddDocBtn />
        </div>
        <div style={{ overflowX: 'auto', marginTop: '1rem' }}>
          <table className="validation-table">
            <thead>
              <tr><th>Document Attendu</th><th>Statut</th><th>Date</th><th>Validation Client</th><th>Action</th></tr>
            </thead>
            <tbody>
              <tr>
                <td>PV de réception</td>
                <td><span className="status-badge pending">Attente</span></td>
                <td>-</td><td>-</td>
                <td><button className="action-button-small">Déposer</button></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

/* ── Phase 9: CLÔTURE AFFAIRE ── */
function Phase9() {
  return (
    <div className="phase-content" id="phase-content-cloture">
      <div className="section-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 600 }}>Clôture de l'Affaire</h3>
          <AddDocBtn />
        </div>
        <div style={{ overflowX: 'auto', marginTop: '1.5rem' }}>
          <table className="validation-table">
            <thead><tr><th>Document Final</th><th>Statut</th><th>Date de Dépôt</th><th>Action</th></tr></thead>
            <tbody>
              {['Rapport final', 'DGD'].map(doc => (
                <tr key={doc}>
                  <td>{doc}</td>
                  <td><span className="status-badge pending">Attente</span></td>
                  <td>-</td>
                  <td><button className="action-button-small">Déposer</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="section-card" style={{ backgroundColor: '#f0fdf4', border: '1px solid #bbf7d0' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 600, color: '#14532d' }}>Validation de la Clôture</h3>
          <span style={{ fontSize: '0.875rem', color: '#6b7280' }}>Cette action est irréversible</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: '1rem' }}>
          <div style={{ flexGrow: 1 }}>
            <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, color: '#166534', marginBottom: '0.25rem' }}>
              Date de clôture administrative
            </label>
            <input type="date" style={{ width: '100%', padding: '0.5rem', border: '1px solid #86efac', borderRadius: '0.375rem', backgroundColor: 'white', boxSizing: 'border-box' }} />
          </div>
          <button
            className="action-button"
            style={{ backgroundColor: '#166534', whiteSpace: 'nowrap' }}
            onClick={() => {
              if (confirm('Confirmez-vous la clôture définitive du projet ? Le statut passera en GARANTIE.'))
                alert('Projet clôturé avec succès. Passage en mode GARANTIE.')
            }}
          >
            Valider la Clôture et Passer en Garantie
          </button>
        </div>
      </div>

      {/* ── Synthèse BTE ── */}
      <div className="section-card">
        <h3 style={{ fontSize: '1.25rem', fontWeight: 600, color: '#1f2937', marginBottom: '1rem' }}>Synthèse du BTE et Suivi du Réalisé</h3>

        <h4 style={{ fontSize: '1rem', fontWeight: 600, color: '#374151', marginBottom: '0.75rem', borderBottom: '1px solid #e5e7eb', paddingBottom: '0.5rem' }}>Répartition des dépenses</h4>
        <div style={{ overflowX: 'auto', marginBottom: '1.5rem' }}>
          <table className="budget-table">
            <thead>
              <tr>
                <th rowSpan={2} style={{ verticalAlign: 'bottom' }}>Postes de coûts</th>
                <th colSpan={2} style={{ textAlign: 'center' }}>BTE</th>
                <th colSpan={2} style={{ textAlign: 'center' }}>Réalisé</th>
                <th colSpan={2} style={{ textAlign: 'center' }}>Déboursé du devis commercial</th>
                <th colSpan={2} style={{ textAlign: 'center' }}>Écart (Réalisé vs BTE)</th>
              </tr>
              <tr>
                <th>Montant €</th><th>% CA</th>
                <th>Montant €</th><th>% CA</th>
                <th>Montant €</th><th>% CA</th>
                <th>Montant €</th><th>% CA</th>
              </tr>
            </thead>
            <tbody>
              {[
                { label: 'ST MOYEN',          bte: '15,000.00', btePct: '15.0%', real: '16,500.00', realPct: '16.5%', devis: '14,000.00', devisPct: '14.0%', ecart: '-1,500.00 €', ecartPct: '-1.5%' },
                { label: 'ST COMPETENCE',     bte: '10,000.00', btePct: '10.0%', real: '9,500.00',  realPct: '9.5%',  devis: '11,000.00', devisPct: '11.0%', ecart: '500.00 €',    ecartPct: '0.5%'  },
                { label: "MAIN D'OEUVRE",     bte: '25,000.00', btePct: '25.0%', real: '26,000.00', realPct: '26.0%', devis: '25,000.00', devisPct: '25.0%', ecart: '-1,000.00 €', ecartPct: '-1.0%' },
                { label: 'FOURNITURES',       bte: '30,000.00', btePct: '30.0%', real: '29,000.00', realPct: '29.0%', devis: '32,000.00', devisPct: '32.0%', ecart: '1,000.00 €',  ecartPct: '1.0%'  },
                { label: 'MATERIEL',          bte: '5,000.00',  btePct: '5.0%',  real: '5,500.00',  realPct: '5.5%',  devis: '5,000.00',  devisPct: '5.0%',  ecart: '-500.00 €',   ecartPct: '-0.5%' },
                { label: 'ETUDES TECHNIQUES', bte: '2,000.00',  btePct: '2.0%',  real: '2,000.00',  realPct: '2.0%',  devis: '2,000.00',  devisPct: '2.0%',  ecart: '0.00 €',      ecartPct: '0.0%'  },
                { label: 'AUTRES DEPENSES',   bte: '1,000.00',  btePct: '1.0%',  real: '1,200.00',  realPct: '1.2%',  devis: '1,000.00',  devisPct: '1.0%',  ecart: '-200.00 €',   ecartPct: '-0.2%' },
              ].map(r => (
                <tr key={r.label}>
                  <td>{r.label}</td>
                  <td className="bg-input-red"><input type="text" defaultValue={r.bte} /></td>
                  <td className="calculated">{r.btePct}</td>
                  <td className="bg-input-yellow"><input type="text" defaultValue={r.real} /></td>
                  <td className="calculated">{r.realPct}</td>
                  <td><input type="text" readOnly defaultValue={r.devis} style={{ backgroundColor: '#f3f4f6' }} /></td>
                  <td className="calculated">{r.devisPct}</td>
                  <td className="calculated">{r.ecart}</td>
                  <td className="calculated">{r.ecartPct}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr style={{ borderTop: '2px solid #d1d5db', fontWeight: 700 }}>
                <td>Total déboursé</td>
                <td className="calculated">88,000.00 €</td><td className="calculated">88.0%</td>
                <td className="calculated">89,700.00 €</td><td className="calculated">89.7%</td>
                <td className="calculated">90,000.00 €</td><td className="calculated">90.0%</td>
                <td className="calculated">-1,700.00 €</td><td className="calculated">-1.7%</td>
              </tr>
            </tfoot>
          </table>
        </div>

        <h4 style={{ fontSize: '1rem', fontWeight: 600, color: '#374151', marginBottom: '0.75rem', borderBottom: '1px solid #e5e7eb', paddingBottom: '0.5rem' }}>Marge Brute</h4>
        <div style={{ overflowX: 'auto', marginBottom: '1.5rem' }}>
          <table className="budget-table">
            <thead>
              <tr>
                <th></th>
                <th style={{ textAlign: 'center' }}>BTE</th>
                <th style={{ textAlign: 'center' }}>Réalisé</th>
                <th style={{ textAlign: 'center' }}>Devis Commercial</th>
                <th style={{ textAlign: 'center' }}>Écart (Réalisé vs BTE)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Prix de vente (€)</td>
                <td><input type="text" readOnly defaultValue="100,000.00" style={{ backgroundColor: '#f3f4f6', textAlign: 'center', width: '100%' }} /></td>
                <td><input type="text" readOnly defaultValue="100,000.00" style={{ backgroundColor: '#f3f4f6', textAlign: 'center', width: '100%' }} /></td>
                <td><input type="text" readOnly defaultValue="100,000.00" style={{ backgroundColor: '#f3f4f6', textAlign: 'center', width: '100%' }} /></td>
                <td className="calculated" style={{ textAlign: 'center' }}>0.00 €</td>
              </tr>
              <tr>
                <td>Marge brute (€)</td>
                <td className="calculated" style={{ textAlign: 'center' }}>12,000.00 €</td>
                <td className="calculated" style={{ textAlign: 'center' }}>10,300.00 €</td>
                <td className="calculated" style={{ textAlign: 'center' }}>10,000.00 €</td>
                <td className="calculated" style={{ textAlign: 'center' }}>-1,700.00 €</td>
              </tr>
              <tr>
                <td>Marge brute (%)</td>
                <td className="calculated" style={{ textAlign: 'center' }}>12.0%</td>
                <td className="calculated" style={{ textAlign: 'center' }}>10.3%</td>
                <td className="calculated" style={{ textAlign: 'center' }}>10.0%</td>
                <td className="calculated" style={{ textAlign: 'center' }}>-1.7%</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h4 style={{ fontSize: '1rem', fontWeight: 600, color: '#374151', marginBottom: '0.75rem', borderBottom: '1px solid #e5e7eb', paddingBottom: '0.5rem' }}>Versions du BTE</h4>
        <div className="bte-versions-grid">
          <div className="bte-version-col">
            <div className="budget-form-item">
              <label>Montant HT du marché signé :</label>
              <input type="text" readOnly defaultValue="100,000.00 €" className="bg-input-yellow" />
            </div>
            <div className="budget-form-item">
              <label>Marge commerciale = BUDGET INI :</label>
              <input type="text" readOnly defaultValue="10.0%" className="bg-input-yellow" />
            </div>
            <div className="budget-form-item">
              <label>Eléments constitutifs de la mise à jour :</label>
              <textarea rows={2} defaultValue="Bilan fin de chantier" style={{ marginTop: '0.25rem', width: '100%', borderRadius: '0.375rem', border: '1px solid #d1d5db', padding: '0.5rem', fontSize: '0.875rem' }} />
            </div>
          </div>
          <div className="bte-version-col">
            <div className="budget-form-item">
              <label>Montant HT BUDGET VLD précédent :</label>
              <input type="text" defaultValue="88,000.00 €" className="bg-input-red" />
            </div>
            <div className="budget-form-item">
              <label>Marge BUDGET VLD précédent :</label>
              <input type="text" defaultValue="12.0%" className="bg-input-red" />
            </div>
          </div>
          <div className="bte-version-col">
            <div className="budget-form-item">
              <label>Montant HT Réalisé Final :</label>
              <input type="text" readOnly defaultValue="89,700.00 €" className="bg-input-yellow" />
            </div>
            <div className="budget-form-item">
              <label>Marge Brute Réalisée :</label>
              <input type="text" readOnly defaultValue="10.3%" className="bg-input-yellow" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ── Checklist group ── */
function ChecklistGroup({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="document-checklist-group" data-target-table={`table-body-${title.toLowerCase().split(' ')[0]}`}>
      <h4>{title}</h4>
      {items.map((item, i) => (
        <div key={i} className="document-checklist-item">
          <input type="checkbox" id={`doc-${i}-${title}`} />
          <label htmlFor={`doc-${i}-${title}`}>{item}</label>
        </div>
      ))}
      <div style={{ marginTop: '0.75rem', paddingTop: '0.75rem', borderTop: '1px solid #e5e7eb' }}>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <input type="text" placeholder="Autre pièce..." style={{ flexGrow: 1, padding: '0.5rem', border: '1px solid #d1d5db', borderRadius: '0.375rem', fontSize: '0.875rem' }} />
          <button type="button" style={{ padding: '0.5rem 0.75rem', backgroundColor: '#4b5563', color: 'white', border: 'none', borderRadius: '0.375rem', cursor: 'pointer', fontWeight: 500 }}>+</button>
        </div>
      </div>
    </div>
  )
}
