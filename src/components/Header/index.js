import {Link, withRouter} from 'react-router-dom'

import Cookies from 'js-cookie'

import {MdHome} from 'react-icons/md'
import {BsBriefcaseFill} from 'react-icons/bs'
import {FiLogOut} from 'react-icons/fi'

import './index.css'

const Header = props => {
  const logout = () => {
    const {history} = props
    Cookies.remove('jwt_token')
    history.replace('/login')
  }

  return (
    <nav className="nav-cont">
      <div className="large-cont">
        <Link to="/">
          <img
            className="large-website-logo"
            src="https://assets.ccbp.in/frontend/react-js/logo-img.png"
            alt="website logo"
          />
        </Link>
        <ul className="large-nav-items-cont">
          <li>
            <Link className="route-link" to="/">
              Home
            </Link>
          </li>
          <li>
            <Link className="route-link" to="/jobs">
              Jobs
            </Link>
          </li>
        </ul>
        <button className="large-logout-button" type="button" onClick={logout}>
          Logout
        </button>
      </div>
      <div className="small-cont">
        <Link className="website-sm-logo-link" to="/">
          <img
            className="small-website-logo"
            src="https://assets.ccbp.in/frontend/react-js/logo-img.png"
            alt="website logo"
          />
        </Link>

        <ul className="small-nav-items-cont">
          <li>
            <Link className="small-route-link" to="/">
              <MdHome className="route-logos" />
            </Link>
          </li>
          <li>
            <Link className="small-route-link" to="/jobs">
              <BsBriefcaseFill className="route-logos" />
            </Link>
          </li>
          <li>
            <button className="sm-logout-btn" type="button" onClick={logout}>
              <FiLogOut className="route-logos" />
            </button>
          </li>
        </ul>
      </div>
    </nav>
  )
}
export default withRouter(Header)
