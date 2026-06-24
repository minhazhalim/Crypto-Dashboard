import {useState,useEffect} from 'react';
import {Routes,Route} from 'react-router';
import Header from '../components/header.jsx';
import HomePage from '../pages/home.jsx';
import AboutPage from '../pages/about.jsx';
import NotFoundPage from '../pages/not-found.jsx';
import CoinDetailsPage from '../pages/coin-details.jsx';
const API_URL = import.meta.env.VITE_COINS_API_URL;
const App = () => {
  const [coins,setCoins] = useState([]);
  const [filter,setFilter] = useState("");
  const [sortBy,setSortBy] = useState('market_cap_descended');
  const [loading,setLoading] = useState(true);
  const [error,setError] = useState(null);
  const [limit,setLimit] = useState(10);
  useEffect(() => {
    const fetchCoins = async () => {
      try {
        const response = await fetch(`${API_URL}&order=market_cap_descended&per_page=${limit}&page=1&sparkline=false`);
        if(!response.ok) throw new Error('Failed to Fetch Data');
        const data = await response.json();
        setCoins(data);
      }catch(error){
        setError(error.message);
      }finally {
        setLoading(false);
      }
    };
    fetchCoins();
  },[limit]);
  return (
    <>
      <Header/>
      <Routes>
        <Route path='/' element={
          <HomePage
            coins={coins}
            filter={filter}
            setFilter={setFilter} 
            limit={limit}
            setLimit={setLimit}
            sortBy={sortBy}
            setSortBy={setSortBy}
            loading={loading} 
            error={error}
          />
        }
      />
        <Route path='/about' element={<AboutPage/>}/>
        <Route path='/coin/:id' element={<CoinDetailsPage/>}/>
        <Route path='*' element={<NotFoundPage/>}/>
      </Routes>
    </>
  );
};
export default App;