import { useState, useRef } from "react";
import { COLORS } from "../../theme";

const TEAM_PIN = "1234";

const SERVICES_LIST = [
  { id: 1, nom: "Accueil et hébergement" },
  { id: 2, nom: "Aide juridique" },
  { id: 3, nom: "Emploi et réinsertion" },
  { id: 4, nom: "Ateliers et formation" },
  { id: 5, nom: "Santé et bien-être" },
  { id: 6, nom: "Familles et enfants" },
  { id: 7, nom: "Pairs aidants" },
];

const SOUS_SERVICES = {
  "Accueil et hébergement": {
    "Accueil et évaluation": [
      "Orientation et évaluation", "Première rencontre", "Plan d'intervention",
      "Référence interne", "Référence externe", "Évaluation des besoins",
    ],
    "Hébergement": [
      "Lit d'urgence", "Hébergement court terme", "Hébergement transitoire",
      "Suivi en chambre", "Gestion des effets personnels", "Consigne et rangement",
    ],
    "Besoins de base": [
      "Douche et vestiaire", "Repas et cuisine", "Buanderie",
      "Transport et déplacement", "Distribution vestimentaire", "Produits d'hygiène",
    ],
    "Accompagnement": [
      "Soutien psychosocial", "Accompagnement médical", "Aide sociale et formulaires",
      "Recherche de logement", "Accompagnement en logement", "Médiation",
    ],
  },
  "Aide juridique": {
    "Services": [
      "Aide sociale et prestations", "Pièces d'identité", "Contraventions et amendes",
      "Droits des locataires", "Tribunal administratif", "Accompagnement juridique",
    ],
  },
  "Emploi et réinsertion": {
    "Services": [
      "Bilan de compétences", "Rédaction de CV", "Préparation aux entrevues",
      "Ateliers recherche d'emploi", "Stages d'intégration",
      "Accompagnement personnalisé", "Suivi post-placement",
    ],
  },
  "Santé et bien-être": {
    "Services": [
      "Soins infirmiers", "Accompagnement médical", "Santé mentale",
      "Dépendances et réduction des méfaits", "Ateliers bien-être",
    ],
  },
};

const STATUTS = [
  "Hébergement d'urgence", "Suivi régulier", "En transition",
  "Logement temporaire", "Autonome", "Sortie récente",
  "De passage", "Référé externe",
];

const CONSEILLERS = [
  "Nadia M.", "Samuel T.", "Amira K.", "Jean-Pierre L.", "Leïla B.",
  "Marco R.", "Yasmine D.", "Thomas G.", "Fatou S.", "Olivier P.",
];

const inputStyle = {
  width: "100%", padding: "12px 16px", borderRadius: 10, border: `1px solid ${COLORS.border}`,
  background: COLORS.bg, color: COLORS.text, fontSize: 15, fontFamily: "'DM Sans', sans-serif",
  outline: "none", boxSizing: "border-box",
};

const labelStyle = { fontSize: 13, fontWeight: 600, color: COLORS.textMuted, marginBottom: 6, display: "block" };

const btnStyle = (active) => ({
  padding: "10px 20px", borderRadius: 10, border: `1px solid ${active ? COLORS.accent : COLORS.border}`,
  background: active ? COLORS.accent : "transparent", color: active ? "#263164" : COLORS.textMuted,
  fontSize: 14, fontWeight: 600, cursor: "pointer", fontFamily: "'DM Sans', sans-serif",
  transition: "all 0.15s",
});

function PinScreen({ onUnlock }) {
  const [pin, setPin] = useState("");
  const [error, setError] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (pin === TEAM_PIN) {
      sessionStorage.setItem("demo_auth", "1");
      onUnlock();
    } else {
      setError(true);
      setPin("");
    }
  };

  return (
    <div style={{ minHeight: "100vh", background: COLORS.bg, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'DM Sans', sans-serif" }}>
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
      <form onSubmit={handleSubmit} style={{ background: COLORS.card, borderRadius: 20, padding: "32px 24px", border: `1px solid ${COLORS.border}`, width: 340, maxWidth: "90vw", textAlign: "center" }}>
        <img src="/logo.svg" alt="Centre de jour" style={{ height: 50, marginBottom: 20 }} />
        <h2 style={{ color: COLORS.text, fontSize: 18, marginBottom: 8 }}>Saisie des visites</h2>
        <p style={{ color: COLORS.textMuted, fontSize: 13, marginBottom: 24 }}>Entrez le code d'accès</p>
        <input type="password" inputMode="numeric" value={pin} onChange={(e) => { setPin(e.target.value); setError(false); }}
          placeholder="Code PIN" autoFocus maxLength={10}
          style={{ ...inputStyle, textAlign: "center", fontSize: 24, letterSpacing: 8, marginBottom: 16 }} />
        {error && <p style={{ color: COLORS.vermillon, fontSize: 13, marginBottom: 12 }}>Code incorrect</p>}
        <button type="submit" style={{ width: "100%", padding: 14, borderRadius: 12, border: "none", background: COLORS.accent, color: "#263164", fontSize: 16, fontWeight: 700, cursor: "pointer", fontFamily: "inherit" }}>
          Accéder
        </button>
      </form>
    </div>
  );
}

export default function Saisie() {
  const [authed, setAuthed] = useState(() => sessionStorage.getItem("demo_auth") === "1");
  const [conseiller, setConseiller] = useState("");
  const [conseillerAutre, setConseillerAutre] = useState("");
  const [service, setService] = useState("");
  const [sousService, setSousService] = useState("");
  const [statut, setStatut] = useState("");
  const [nouveau, setNouveau] = useState(null);
  const [avecRdv, setAvecRdv] = useState(null);
  const [nomClient, setNomClient] = useState("");
  const [telephone, setTelephone] = useState("");
  const [notes, setNotes] = useState("");
  const [saving, setSaving] = useState(false);
  const [confirmation, setConfirmation] = useState(null);
  const [dernieres, setDernieres] = useState([]);
  const serviceRef = useRef(null);

  const isJuridique = service === "Aide juridique";
  const sousServicesGroups = SOUS_SERVICES[service] || null;
  const conseillerFinal = conseiller === "__autre" ? conseillerAutre : conseiller;

  const resetForm = () => {
    setService(""); setSousService(""); setStatut(""); setNouveau(null);
    setAvecRdv(null); setNomClient(""); setTelephone(""); setNotes("");
    setTimeout(() => serviceRef.current?.focus(), 100);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!service || !statut) return;

    setSaving(true);

    // Demo mode — no actual database write
    const now = new Date();
    const heure = `${now.getHours().toString().padStart(2, "0")}:${now.getMinutes().toString().padStart(2, "0")}`;
    setDernieres(prev => [
      { heure, conseiller: conseillerFinal, service, statut: statut.split(" ")[0], nouveau, id: Date.now() },
      ...prev.slice(0, 9),
    ]);

    setConfirmation("Visite enregistrée !");
    setTimeout(() => setConfirmation(null), 2500);
    resetForm();
    setSaving(false);
  };

  if (!authed) return <PinScreen onUnlock={() => setAuthed(true)} />;

  return (
    <div style={{ minHeight: "100vh", background: COLORS.bg, color: COLORS.text, fontFamily: "'DM Sans', -apple-system, sans-serif" }}>
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />

      <header className="saisie-header" style={{ padding: "20px 24px", borderBottom: `1px solid ${COLORS.border}`, background: COLORS.card, display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap" }}>
        <img src="/logo.svg" alt="Centre de jour" className="saisie-logo" style={{ height: 70 }} />
        <span className="saisie-title" style={{ fontSize: 26, fontWeight: 700, fontFamily: "'DM Sans', sans-serif" }}>Saisie des visites</span>
      </header>

      <main style={{ maxWidth: 600, margin: "0 auto", padding: "20px 16px" }}>
        {confirmation && (
          <div style={{ background: "rgba(108,186,199,0.15)", border: `1px solid ${COLORS.accent}`, borderRadius: 12, padding: "14px 20px", marginBottom: 16, textAlign: "center", fontSize: 15, fontWeight: 600, color: COLORS.accent }}>
            {confirmation}
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ background: COLORS.card, borderRadius: 16, padding: 24, border: `1px solid ${COLORS.border}`, display: "flex", flexDirection: "column", gap: 18 }}>
          <div>
            <label style={labelStyle}>Intervenant rencontré</label>
            <select value={conseiller} onChange={(e) => { setConseiller(e.target.value); if (e.target.value !== "__autre") setConseillerAutre(""); }} style={inputStyle}>
              <option value="">— Aucun / Non précisé —</option>
              {CONSEILLERS.map(c => <option key={c} value={c}>{c}</option>)}
              <option value="__autre">Autre...</option>
            </select>
            {conseiller === "__autre" && (
              <input type="text" value={conseillerAutre} onChange={(e) => setConseillerAutre(e.target.value)}
                placeholder="Nom du conseiller" autoFocus
                style={{ ...inputStyle, marginTop: 8 }} />
            )}
          </div>

          <hr style={{ border: "none", borderTop: `1px solid ${COLORS.border}`, margin: "4px 0" }} />

          <div>
            <label style={labelStyle}>Service demandé *</label>
            <select ref={serviceRef} value={service} onChange={(e) => { setService(e.target.value); setSousService(""); }} required style={inputStyle}>
              <option value="">— Choisir le service —</option>
              {SERVICES_LIST.map(s => <option key={s.id} value={s.nom}>{s.nom}</option>)}
            </select>
          </div>

          {sousServicesGroups && (
            <div>
              <label style={labelStyle}>Sous-service</label>
              <select value={sousService} onChange={(e) => setSousService(e.target.value)} style={inputStyle}>
                <option value="">— Optionnel —</option>
                {Object.entries(sousServicesGroups).map(([group, items]) => (
                  <optgroup key={group} label={group}>
                    {items.map(item => <option key={item} value={item}>{item}</option>)}
                  </optgroup>
                ))}
              </select>
            </div>
          )}

          <hr style={{ border: "none", borderTop: `1px solid ${COLORS.border}`, margin: "4px 0" }} />

          <div>
            <label style={labelStyle}>Situation de vie *</label>
            <select value={statut} onChange={(e) => setStatut(e.target.value)} required style={inputStyle}>
              <option value="">— Choisir la situation —</option>
              {STATUTS.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>

          <div>
            <label style={labelStyle}>Nouvel usager?</label>
            <div style={{ display: "flex", gap: 10 }}>
              <button type="button" onClick={() => setNouveau(true)} style={btnStyle(nouveau === true)}>Oui</button>
              <button type="button" onClick={() => setNouveau(false)} style={btnStyle(nouveau === false)}>Non</button>
            </div>
          </div>

          <div>
            <label style={labelStyle}>Avec rendez-vous?</label>
            <div style={{ display: "flex", gap: 10 }}>
              <button type="button" onClick={() => setAvecRdv(true)} style={btnStyle(avecRdv === true)}>Oui</button>
              <button type="button" onClick={() => setAvecRdv(false)} style={btnStyle(avecRdv === false)}>Non</button>
            </div>
          </div>

          {!isJuridique && (
            <>
              <hr style={{ border: "none", borderTop: `1px solid ${COLORS.border}`, margin: "4px 0" }} />
              <div>
                <label style={labelStyle}>Nom usager</label>
                <input type="text" value={nomClient} onChange={(e) => setNomClient(e.target.value)} placeholder="Optionnel" style={inputStyle} />
              </div>
              <div>
                <label style={labelStyle}>Téléphone</label>
                <input type="tel" value={telephone} onChange={(e) => setTelephone(e.target.value)} placeholder="Optionnel" style={inputStyle} />
              </div>
            </>
          )}

          <div>
            <label style={labelStyle}>Notes</label>
            <textarea value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Optionnel" rows={2} style={{ ...inputStyle, resize: "vertical" }} />
          </div>

          <button type="submit" disabled={saving || !service || !statut}
            style={{
              width: "100%", padding: 16, borderRadius: 14, border: "none",
              background: (!service || !statut) ? COLORS.border : COLORS.accent,
              color: (!service || !statut) ? COLORS.textMuted : "#263164",
              fontSize: 17, fontWeight: 700, cursor: (!service || !statut) ? "not-allowed" : "pointer",
              fontFamily: "inherit", transition: "all 0.2s",
              boxShadow: (service && statut) ? `0 4px 20px ${COLORS.accent}33` : "none",
            }}>
            {saving ? "Enregistrement..." : "ENREGISTRER LA VISITE"}
          </button>
        </form>

        {dernieres.length > 0 && (
          <div style={{ marginTop: 24, background: COLORS.card, borderRadius: 16, padding: 20, border: `1px solid ${COLORS.border}` }}>
            <h3 style={{ fontSize: 14, fontWeight: 600, color: COLORS.textMuted, marginBottom: 12 }}>Dernières saisies</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {dernieres.map(d => (
                <div key={d.id} style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 12px", background: COLORS.bg, borderRadius: 8, fontSize: 13, flexWrap: "wrap" }}>
                  <span style={{ color: COLORS.accent, fontWeight: 600 }}>{d.heure}</span>
                  <span style={{ color: COLORS.text, fontWeight: 500 }}>{d.conseiller || "—"}</span>
                  <span style={{ color: COLORS.textMuted }}>·</span>
                  <span style={{ color: COLORS.text }}>{d.service}</span>
                  <span style={{ color: COLORS.textMuted }}>·</span>
                  <span style={{ color: COLORS.textMuted }}>{d.statut}</span>
                  {d.nouveau && <span style={{ background: "rgba(108,186,199,0.2)", color: COLORS.accent, padding: "1px 6px", borderRadius: 4, fontSize: 11, fontWeight: 600 }}>nouveau</span>}
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      <style>{`
        @media (max-width: 480px) {
          .saisie-header { padding: 14px 16px !important; gap: 10px !important; }
          .saisie-logo { height: 40px !important; }
          .saisie-title { fontSize: 18px !important; font-size: 18px !important; }
        }
        @media (min-width: 481px) and (max-width: 768px) {
          .saisie-logo { height: 55px !important; }
          .saisie-title { font-size: 22px !important; }
        }
      `}</style>
    </div>
  );
}
