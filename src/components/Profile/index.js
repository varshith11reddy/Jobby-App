import {Component} from 'react'
import Cookies from 'js-cookie'

import Loader from 'react-loader-spinner'

import './index.css'

const apiStatusConst = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

class Profile extends Component {
  state = {profileData: {}, apiStatus: apiStatusConst.initial}

  componentDidMount() {
    this.getProfileData()
  }

  getProfileData = async () => {
    this.setState({apiStatus: apiStatusConst.inProgress})
    const jwtToken = Cookies.get('jwt_token')
    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: 'GET',
    }
    const apiurl = 'https://apis.ccbp.in/profile'
    const response = await fetch(apiurl, options)
    if (response.ok) {
      const data = await response.json()
      const each = data.profile_details
      const updatedData = {
        name: each.name,
        profileImgUrl: each.profile_image_url,
        shortBio: each.short_bio,
      }

      this.setState({
        profileData: updatedData,
        apiStatus: apiStatusConst.success,
      })
    } else {
      this.setState({
        apiStatus: apiStatusConst.failure,
      })
    }
  }

  renderProfileView = () => {
    const {profileData} = this.state
    const {name, profileImgUrl, shortBio} = profileData
    return (
      <div className="profile-cont">
        <img className="profile-img" src={profileImgUrl} alt="profile" />
        <h1 className="profile-name">{name}</h1>
        <p className="profile-bio">{shortBio}</p>
      </div>
    )
  }

  renderLoadingView = () => (
    <div className="products-loader-container loadcont">
      <Loader type="ThreeDots" color="#0b69ff" height="50" width="50" />
    </div>
  )

  renderFailureView = () => (
    <div className="profile-failure-cont">
      <button className="retry-btn" type="button" onClick={this.getProfileData}>
        Retry
      </button>
    </div>
  )

  render() {
    const {apiStatus} = this.state

    switch (apiStatus) {
      case apiStatusConst.success:
        return this.renderProfileView()
      case apiStatusConst.failure:
        return this.renderFailureView()
      case apiStatusConst.inProgress:
        return this.renderLoadingView()
      default:
        return null
    }
  }
}
export default Profile
