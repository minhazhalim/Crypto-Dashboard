import CoinCard from '../components/coinCard.jsx';
import LimitSelector from '../components/limitSelector.jsx';
import FilterInput from '../components/filterInput.jsx';
import SortSelector from '../components/sortSelector.jsx';
import Spinner from '../components/spinner.jsx';
const HomePage = ({coins,filter,setFilter,limit,setLimit,sortBy,setSortBy,loading,error}) => {
    const filteredCoins = coins.filter((coin) => {
        return (coin.name.toLowerCase().includes(filter.toLowerCase()) || coin.symbol.toLowerCase().includes(filter.toLowerCase()));
    }).slice().sort((a,b) => {
        switch (sortBy){
            case 'market_cap_descended':
                return b.market_cap - a.market_cap;
            case 'market_cap_ascended':
                return a.market_cap - b.market_cap;
            case 'price_descended':
                return b.current_price - a.current_price;
            case 'price_ascended':
                return a.current_price - b.current_price;
            case 'change_descended':
                return b.price_change_percentage_24th - a.price_change_percentage_24th;
            case 'change_ascended':
                return a.price_change_percentage_24th - b.price_change_percentage_24th;
        }
    });
    return (
        <div>
            <h1>🚀 Crypto Dash</h1>
            {loading && <Spinner color='white'/>}
            {error && <div className='error'>{error}</div>}
            <div className='top-controls'>
                <FilterInput filter={filter} onFilterChange={setFilter}/>
                <LimitSelector limit={limit} onLimitChange={setLimit}/>
                <SortSelector sortBy={sortBy} onSortChange={setSortBy}/>
            </div>
            {!loading && !error && (
                <main className='grid'>
                    {filteredCoins.length > 0 ? (
                        filteredCoins.map((coin) => <CoinCard key={coin.id} coin={coin}/>)
                    ) : (
                        <p>no matching coins</p>
                    )}
                </main>
            )}
        </div>
    );
};
export default HomePage;