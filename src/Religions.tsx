// Section « Religions » : les trois grandes religions et leurs parallèles avec les textes plus anciens.
import { useState } from "react";
import { PARALLELES, RELIGIONS, RELIGIONS_SOURCES } from "./data/religions";
import { parler } from "./lib/voix";

export function Religions({ aller }: { aller: (e: string, p?: string) => void }) {
  const [ouvert, setOuvert] = useState<string | null>(null);
  const [rel, setRel] = useState<string | null>(null);
  return (
    <div className="page">
      <p className="gros">Le judaïsme, le christianisme et l'islam sont nés au Proche-Orient. Bien avant eux, les Sumériens, les Babyloniens et les Égyptiens avaient déjà écrit des récits qui leur ressemblent.</p>
      <p className="note">Ici : les faits (dates et contenu des textes), ce qui se ressemble, ce qui diffère, et ce qu'en disent les historiens. Pour les croyants, ces textes ont aussi un sens religieux.</p>
      <h3>Les trois religions</h3>
      <div className="trois-rel" data-recit={rel ? undefined : RELIGIONS.map((r) => `${r.nom}. ${r.origine} ${r.croyance} ${r.lien}`).join(" ")}>
        {RELIGIONS.map((r) => (
          <button key={r.id} className={"rel-carte pierre" + (rel === r.id ? " choisie" : "")} style={{ borderColor: r.couleur }} onClick={() => setRel(rel === r.id ? null : r.id)}>
            <b>{r.nom}</b>
          </button>
        ))}
      </div>
      {RELIGIONS.filter((r) => r.id === rel).map((r) => (
        <div key={r.id} className="encart" style={{ borderLeft: `5px solid ${r.couleur}` }}>
          <h3>{r.nom}</h3>
          <p><b>Origine :</b> {r.origine}</p>
          <p><b>Textes :</b> {r.texte}</p>
          <p><b>Croyance :</b> {r.croyance}</p>
          <p><b>Lien avec la Mésopotamie :</b> {r.lien}</p>
          <p className="note">Aujourd'hui : {r.fideles}.</p>
          <button className="voix pierre" onClick={() => parler(`${r.nom}. ${r.origine} ${r.croyance} ${r.lien}`)}><img className="ic" src="img/boutons/bouton-voix.webp" alt="" />Écouter</button>
        </div>
      ))}
      <h3>Les parallèles avec les textes plus anciens</h3>
      <div className="frise-rel">
        {PARALLELES.map((p) => {
          const o = ouvert === p.id;
          return (
            <div key={p.id} className={"parallele pierre-fond" + (o ? " ouvert" : "")} data-recit={o ? undefined : `${p.titre}. ${p.recit} Ce qui se ressemble : ${p.ressemblances.join(" ")} Ce qui diffère : ${p.differences.join(" ")} Ce qu'en disent les historiens : ${p.explication}`}>
              <button className="parallele-tete" onClick={() => setOuvert(o ? null : p.id)}>
                <b>{p.titre}</b><small>{p.ancien}</small><span className="fleche-ouvrir">{o ? "▲" : "▼"}</span>
              </button>
              {o && (
                <div className="parallele-corps">
                  <p className="sous">{p.ancienDate}</p>
                  <p className="gros">{p.recit}</p>
                  <div className="deux-col">
                    <div className="col-ok"><div className="etage-titre">Ce qui se ressemble</div><ul>{p.ressemblances.map((x) => <li key={x}>{x}</li>)}</ul></div>
                    <div className="col-diff"><div className="etage-titre">Ce qui diffère</div><ul>{p.differences.map((x) => <li key={x}>{x}</li>)}</ul></div>
                  </div>
                  <div className="analyse"><b>Ce qu'en disent les historiens :</b> {p.explication}</div>
                  <p className="source">Source ancienne : {p.ancienSource}</p>
                  <div className="ligne-boutons">
                    <button className="voix pierre" onClick={() => parler(`${p.titre}. ${p.recit} Ce qui se ressemble : ${p.ressemblances.join(" ")} Ce qui diffère : ${p.differences.join(" ")} ${p.explication}`)}><img className="ic" src="img/boutons/bouton-voix.webp" alt="" />Écouter</button>
                    {p.tablette && <button className="voix pierre" onClick={() => aller("tablette", p.tablette)}><img className="ic" src="img/boutons/bouton-lecture.webp" alt="" />Voir une tablette de Gilgamesh dans l'appli</button>}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
      <h3>Sources</h3>
      <ul className="source">{RELIGIONS_SOURCES.map((s) => <li key={s}>{s}</li>)}</ul>
    </div>
  );
}
