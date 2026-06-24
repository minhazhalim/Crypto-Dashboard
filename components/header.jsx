import {Link} from 'react-router';
const Header = () => {
    return (
        <div className='top-nav'>
            <Link to='/'>home</Link>
            <Link to='/about'>about</Link>
        </div>
    );
};
export default Header;