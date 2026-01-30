import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useF1Data } from '../hooks/useF1Data';

const Teams = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const { data } = useF1Data('constructors');

  const teamDrivers = {
    ferrari: ['Charles Leclerc', 'Lewis Hamilton'], 
    red_bull: ['Max Verstappen', 'Isack Hadjar'], 
    mercedes: ['George Russell', 'Kimi Antonelli'], 
    mclaren: ['Lando Norris', 'Oscar Piastri'], 
    aston_martin: ['Fernando Alonso', 'Lance Stroll'], 
    alpine: ['Pierre Gasly', 'Franco Colapinto'], 
    williams: ['Alex Albon', 'Carlos Sainz'], 
    rb: ['Liam Lawson', 'Arvid Lindblad'], 
    haas: ['Esteban Ocon', 'Oliver Bearman'], 
    sauber: ['Nico Hulkenberg', 'Gabriel Bortoleto'], 
    audi: ['Nico Hulkenberg', 'Gabriel Bortoleto'],   
    cadillac: ['Sergio Perez', 'Valtteri Bottas'] 
  };


  const rawTeams = data?.ConstructorTable?.Constructors || [];

  const sortedTeams = [...rawTeams].sort((a, b) => {
    if (a.constructorId === 'ferrari') return -1;
    if (b.constructorId === 'ferrari') return 1;
    return 0;
  });

  const filteredTeams = sortedTeams.filter((team) => {
    const term = searchTerm.toLowerCase();
    

    const matchName = team.name.toLowerCase().includes(term);
    const matchNation = team.nationality.toLowerCase().includes(term);
    const drivers = teamDrivers[team.constructorId] || [];
    const matchDriver = drivers.some(d => d.toLowerCase().includes(term));

    return matchName || matchNation || matchDriver;
  });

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

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-6">
        <h2 className="text-4xl font-black italic uppercase border-l-8 border-red-600 pl-4 text-gray-800">
          F1 Отбори
        </h2>

        <input 
          type="text" 
          placeholder="Търси отбор" 
          className="w-full md:w-96 p-4 rounded-xl border-2 border-gray-200 focus:border-red-600 focus:outline-none shadow-sm transition-all text-gray-700 font-bold"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredTeams.length > 0 ? (
          filteredTeams.map((team) => (
            <Link to={`/team/${team.constructorId}`} key={team.constructorId} className="group">
              <div className={`bg-white p-8 rounded-3xl shadow-lg border-t-8 ${getTeamColor(team.constructorId)} transition-all duration-300 transform group-hover:-translate-y-2 hover:shadow-2xl h-full flex flex-col justify-between`}>
                
                {/* Горна част на картата */}
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">{team.name}</h3>
                  <p className="text-gray-400 text-sm uppercase tracking-widest">{team.nationality}</p>
                </div>

              </div>
            </Link>
          ))
        ) : (
          <p className="col-span-full text-center text-gray-500 text-xl italic">
            Няма резултати за "{searchTerm}"
          </p>
        )}
      </div>
    </div>
  );
};

export default Teams;