import { useParams, Link } from 'react-router-dom';
import { useF1Data } from '../hooks/useF1Data';

const TeamDetails = () => {
  const { teamId } = useParams();
  const { data } = useF1Data('constructors');

  // 1. Дефинираме същата функция за цветовете тук
  const getTeamColor = (id) => {
    switch(id) {
      case 'ferrari': return 'border-red-600';
      case 'red_bull': return 'border-blue-900';
      case 'mercedes': return 'border-teal-400';
      case 'mclaren': return 'border-orange-500';
      case 'aston_martin': return 'border-green-700';
      case 'alpine': return 'border-blue-600';
      case 'williams': return 'border-sky-500';
      case 'rb': return 'border-indigo-600';
      case 'haas': return 'border-gray-800';
      case 'audi': return 'border-slate-500';
      case 'cadillac': return 'border-yellow-600';
      default: return 'border-gray-300';
    }
  };

  const team = data?.ConstructorTable?.Constructors?.find(t => t.constructorId === teamId);

  if (!team) return (
    <div className="text-center mt-20">
      <p className="mb-4">Отборът не е намерен</p>
      <Link to="/" className="text-red-600 underline">Върни се в началото</Link>
    </div>
  );

  return (
    <div className="max-w-3xl mx-auto px-4 py-20">
      <Link to="/" className="text-gray-500 hover:text-red-600 font-bold mb-8 inline-block transition">Назад към списъка</Link>
      
      {/* 2. Тук прилагаме динамичния цвят чрез функцията */}
      <div className={`bg-white rounded-[40px] shadow-2xl p-10 border-t-[16px] ${getTeamColor(team.constructorId)}`}>
        
        <h1 className="text-5xl font-black italic uppercase mb-6 text-gray-900 tracking-tighter">
          {team.name}
        </h1>
        
        <div className="bg-gray-50 p-6 rounded-2xl mb-8">
          <p className="text-gray-400 text-xs font-bold uppercase mb-1">Националност</p>
          <p className="text-2xl font-bold text-gray-800">{team.nationality}</p>
        </div>
        
        <a 
          href={team.url} 
          target="_blank" 
          rel="noreferrer" 
          className="block w-full text-center bg-gray-900 text-white py-4 rounded-xl font-bold hover:bg-red-600 transition shadow-lg uppercase tracking-wider"
        >
          Подробна информация за отбора
        </a>
      </div>
    </div>
  );
};

export default TeamDetails;