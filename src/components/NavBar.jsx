import {NavLink} from 'react-router-dom'

function NavBar(){
    return(
        <div>
            <nav>
                <NavLink
                    to='/'
                    end
                    className={({isActive}) => isActive ? 'active' : ''}
                >
                    Home
                </NavLink>
                <NavLink
                    to='/courses'
                    className={({isActive}) => isActive ? 'active' : ''}
                >
                    Courses
                </NavLink>
                <NavLink
                    to='/about'
                    className={({isActive}) => isActive ? 'active' : ''}
                >
                    About
                </NavLink>

            </nav>
        </div>
    )
}

export default NavBar