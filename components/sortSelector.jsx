const SortSelector = ({sortBy,onSortChange}) => {
    return (
        <div className='controls'>
            <label htmlFor='sort'>sort By:</label>
            <select id='sort' value={sortBy} onChange={(event) => onSortChange(event.target.value)}>
                <option value='market_cap_descended'>market cap (high To low)</option>
                <option value='market_cap_ascended'>market cap (low To high)</option>
                <option value='price_descended'>price (high To low)</option>
                <option value='price_ascended'>price (low To high)</option>
                <option value='change_descended'>24h change (high To low)</option>
                <option value='change_ascended'>24h change (low To high)</option>
            </select>
        </div>
    );
};
export default SortSelector;