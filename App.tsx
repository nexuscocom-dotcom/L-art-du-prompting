
import React, { useState } from 'react';
import { analyzePrompt } from './services/geminiService';
import { AnalysisResult } from './types';
import { Icons, PROMPT_TEMPLATES } from './constants';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'intro' | 'practice' | 'templates' | 'results'>('intro');
  const [userInput, setUserInput] = useState<string>('');
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [copyStatus, setCopyStatus] = useState<string | null>(null);

  const scenario = {
    title: "Le rapport de Marc",
    content: "Ton collègue Marc vient de t'envoyer un fichier PDF de 40 pages contenant les résultats de l'étude de marché annuelle. Il doit présenter les points clés à la direction demain matin à 9h. Il te demande de l'aider à extraire les 5 tendances majeures.",
    challenge: "Rédige un prompt pour demander à l'IA de traiter ce document pour Marc."
  };

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopyStatus(id);
    setTimeout(() => setCopyStatus(null), 2000);
  };

  const handleAnalysis = async () => {
    if (!userInput.trim()) return;
    setLoading(true);
    try {
      const promptToAnalyze = `SCÉNARIO : ${scenario.content}\n\nPROMPT DE L'UTILISATEUR : "${userInput}"`;
      const result = await analyzePrompt(promptToAnalyze);
      setAnalysis(result);
      setActiveTab('results');
    } catch (error) {
      console.error("Erreur d'analyse", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center p-4 md:p-8">
      {/* Header */}
      <header className="w-full max-w-4xl mb-8 flex justify-between items-center">
        <div className="text-left">
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">L'Art du Prompting</h1>
          <p className="text-slate-500 text-sm">Activité interactive pour Rise 360</p>
        </div>
        <div className="hidden md:block">
          <span className="bg-indigo-100 text-indigo-700 text-xs font-bold px-3 py-1 rounded-full">INTERACTIF</span>
        </div>
      </header>

      {/* Navigation */}
      <nav className="flex space-x-1 mb-8 bg-white p-1 rounded-2xl shadow-sm border border-slate-200 w-full max-w-4xl overflow-x-auto">
        <TabButton active={activeTab === 'intro'} onClick={() => setActiveTab('intro')} label="Les Principes" />
        <TabButton active={activeTab === 'practice'} onClick={() => setActiveTab('practice')} label="Atelier" />
        <TabButton active={activeTab === 'templates'} onClick={() => setActiveTab('templates')} label="Modèles Copiables" />
        {analysis && <TabButton active={activeTab === 'results'} onClick={() => setActiveTab('results')} label="Analyse" />}
      </nav>

      <main className="w-full max-w-4xl">
        {activeTab === 'intro' && (
          <div className="bg-white rounded-3xl shadow-xl border border-slate-200 p-8 animate-fadeIn">
            <h2 className="text-2xl font-bold mb-6 text-indigo-700">Maîtriser l'Intelligence Artificielle</h2>
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <FeatureCard icon={<Icons.Target />} title="Précision" text="Évitez les réponses vagues en étant spécifique." />
              <FeatureCard icon={<Icons.Clock />} title="Efficacité" text="Gagnez du temps sur vos tâches répétitives." />
              <FeatureCard icon={<Icons.Adjustments />} title="Structure" text="Utilisez le framework R.C.T.F. (Rôle, Contexte, Tâche, Format)." />
              <FeatureCard icon={<Icons.Brain />} title="Expertise" text="Exploitez 100% des capacités des modèles LLM." />
            </div>
            <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
              <p className="text-slate-700 leading-relaxed italic">
                "Un prompt bien formulé est la clé pour transformer l'IA en un véritable collaborateur stratégique."
              </p>
            </div>
          </div>
        )}

        {activeTab === 'practice' && (
          <div className="bg-white rounded-3xl shadow-xl border border-slate-200 p-8 animate-fadeIn">
            <div className="mb-8 p-6 bg-indigo-50 border border-indigo-100 rounded-2xl">
              <h3 className="text-indigo-900 font-bold flex items-center mb-2">
                <span className="mr-2">📝</span> Mission : {scenario.title}
              </h3>
              <p className="text-indigo-800 text-sm leading-relaxed mb-4">{scenario.content}</p>
              <p className="text-indigo-900 font-bold text-sm">👉 {scenario.challenge}</p>
            </div>

            <textarea
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
              placeholder="Rédigez votre prompt ici en appliquant la méthode R.C.T.F..."
              className="w-full h-56 p-6 bg-slate-50 border-2 border-slate-200 rounded-2xl focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all resize-none text-slate-700"
            />

            <button 
              onClick={handleAnalysis}
              disabled={userInput.trim().length < 15 || loading}
              className={`mt-6 w-full py-4 rounded-xl font-bold transition-all flex items-center justify-center space-x-2 ${userInput.trim().length >= 15 && !loading ? 'bg-indigo-600 text-white hover:bg-indigo-500 shadow-lg shadow-indigo-100' : 'bg-slate-100 text-slate-400 cursor-not-allowed'}`}
            >
              {loading ? <span>Analyse en cours...</span> : <span>Soumettre pour Analyse</span>}
            </button>
          </div>
        )}

        {activeTab === 'templates' && (
          <div className="bg-white rounded-3xl shadow-xl border border-slate-200 p-8 animate-fadeIn">
            <h2 className="text-2xl font-bold mb-6">Bibliothèque de Prompts</h2>
            <div className="space-y-4">
              {PROMPT_TEMPLATES.map((tmpl) => (
                <div key={tmpl.id} className="group relative p-6 bg-slate-50 border border-slate-100 rounded-2xl hover:border-indigo-200 transition-all">
                  <div className="flex justify-between items-start mb-3">
                    <span className="text-xs font-black text-indigo-500 uppercase tracking-widest">{tmpl.category}</span>
                    <button 
                      onClick={() => handleCopy(tmpl.text, tmpl.id)}
                      className="p-2 hover:bg-white rounded-lg transition-colors text-slate-400 hover:text-indigo-600"
                      title="Copier le code"
                    >
                      {copyStatus === tmpl.id ? <span className="text-xs font-bold text-emerald-500">Copié !</span> : <Icons.Copy />}
                    </button>
                  </div>
                  <h4 className="font-bold text-slate-800 mb-2">{tmpl.title}</h4>
                  <p className="text-sm text-slate-600 font-mono bg-white p-4 rounded-xl border border-slate-100">
                    {tmpl.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'results' && analysis && (
          <div className="bg-white rounded-3xl shadow-xl border border-slate-200 p-8 animate-fadeIn">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-2xl font-bold">Résultat de l'analyse</h2>
              <div className="text-4xl font-black text-indigo-600 bg-indigo-50 px-5 py-2 rounded-2xl">
                {analysis.score}<span className="text-lg opacity-50">/100</span>
              </div>
            </div>

            <div className="mb-8 p-6 bg-slate-900 rounded-2xl text-white relative group">
              <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                <button 
                  onClick={() => handleCopy(userInput, 'user-prompt')}
                  className="bg-white/10 hover:bg-white/20 p-2 rounded-lg"
                >
                  {copyStatus === 'user-prompt' ? <span className="text-xs font-bold text-emerald-400">Prêt à l'emploi !</span> : <Icons.Copy />}
                </button>
              </div>
              <p className="text-slate-400 text-xs mb-2 uppercase font-bold">Votre prompt final :</p>
              <p className="text-sm font-mono leading-relaxed">{userInput}</p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div className="p-6 bg-emerald-50 border border-emerald-100 rounded-2xl">
                <h4 className="font-bold text-emerald-800 mb-3 flex items-center">
                  <span className="mr-2">✅</span> Points Forts
                </h4>
                <ul className="text-sm text-emerald-700 space-y-2">
                  {analysis.strengths.map((s, i) => <li key={i}>• {s}</li>)}
                </ul>
              </div>
              <div className="p-6 bg-amber-50 border border-amber-100 rounded-2xl">
                <h4 className="font-bold text-amber-800 mb-3 flex items-center">
                  <span className="mr-2">💡</span> Améliorations
                </h4>
                <ul className="text-sm text-amber-700 space-y-2">
                  {analysis.improvements.map((s, i) => <li key={i}>• {s}</li>)}
                </ul>
              </div>
            </div>

            <p className="text-slate-600 bg-slate-50 p-6 rounded-2xl border border-slate-100 italic mb-8">
              "{analysis.feedback}"
            </p>

            <button 
              onClick={() => setActiveTab('practice')}
              className="w-full py-4 border-2 border-slate-200 rounded-xl font-bold text-slate-500 hover:bg-slate-50 transition-all"
            >
              Recommencer l'exercice
            </button>
          </div>
        )}
      </main>

      <footer className="mt-12 text-slate-400 text-xs flex flex-col items-center">
        <p>Formation Interactive Prompting v2.0</p>
        <button className="mt-2 text-indigo-400 hover:underline">Guide d'intégration Rise 360</button>
      </footer>
    </div>
  );
};

/* Components */
const TabButton = ({ active, onClick, label }: { active: boolean, onClick: () => void, label: string }) => (
  <button onClick={onClick} className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all whitespace-nowrap ${active ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-500 hover:bg-slate-50'}`}>
    {label}
  </button>
);

const FeatureCard = ({ icon, title, text }: { icon: any, title: string, text: string }) => (
  <div className="flex items-start space-x-4 p-5 rounded-2xl border border-slate-50 hover:bg-indigo-50/20 transition-all">
    <div className="w-10 h-10 bg-indigo-100 rounded-xl flex items-center justify-center text-indigo-600 flex-shrink-0">{icon}</div>
    <div>
      <h4 className="font-bold text-slate-800">{title}</h4>
      <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">{text}</p>
    </div>
  </div>
);

export default App;
