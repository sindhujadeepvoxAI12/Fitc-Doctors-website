import './Header.css'

function Header(){
    return(
        <header className='main-header'>
            <div className='search-container'>
                <input type="text" placeholder="Search..." className="search-input" />  
            </div>
            <div className='user-profile'>
                <div className='profile-avatar'>
                <span className="profile-icon">👤</span>
             </div>
            </div>

        </header>
    )
}
export default Header;