
import React from 'react';

export const COLORS = {
  Role: 'bg-blue-100 text-blue-700 border-blue-200',
  Context: 'bg-purple-100 text-purple-700 border-purple-200',
  Task: 'bg-emerald-100 text-emerald-700 border-emerald-200',
  Format: 'bg-amber-100 text-amber-700 border-amber-200',
};

export const Icons = {
  Target: () => <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>,
  Clock: () => <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>,
  Adjustments: () => <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10" /></svg>,
  Brain: () => <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707" /></svg>,
  Copy: () => <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7v8a2 2 0 002 2h6M8 7V5a2 2 0 012-2h4.586a1 1 0 01.707.293l4.414 4.414a1 1 0 01.293.707V15a2 2 0 01-2 2h-2M8 7H6a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2v-2" /></svg>
};

export const PROMPT_TEMPLATES = [
  {
    id: 't1',
    category: 'Analyse',
    title: 'Analyse de rapport (Méthode RCTF)',
    text: "Agis en tant qu'Analyste Business Sénior. Je vais te donner un rapport de marché de 40 pages. Ta mission est d'en extraire les 5 tendances technologiques majeures pour l'année prochaine. Présente tes résultats sous forme de tableau Markdown avec colonnes : Tendance, Impact (1-10), Action recommandée."
  },
  {
    id: 't2',
    category: 'Créativité',
    title: 'Génération de script pédagogique',
    text: "Agis en tant qu'Ingénieur Pédagogique. Le contexte est la création d'un module Rise 360 sur l'IA. Rédige un script de vidéo de 2 minutes pour introduire le concept de 'Prompt Engineering'. Le ton doit être engageant et accessible. Format : Script avec indications visuelles et audio entre crochets."
  },
  {
    id: 't3',
    category: 'Synthèse',
    title: 'Résumé pour décideurs',
    text: "Agis en tant que Secrétaire de Direction. Synthétise les notes de réunion suivantes pour mon manager qui n'a que 30 secondes pour les lire. Concentre-toi uniquement sur les décisions prises et les échéances. Format : Liste à puces concise (max 150 mots)."
  }
];
