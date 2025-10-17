import {Component} from 'react'

import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'
import {IoLocationSharp} from 'react-icons/io5'
import {BsBriefcaseFill} from 'react-icons/bs'
import {FaStar, FaExternalLinkAlt} from 'react-icons/fa'

import SimilarJobItem from '../SimilarJobItem'
import Header from '../Header'

import './index.css'

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

class JobItemDetails extends Component {
  state = {
    jobData: {},
    similarJobsData: [],
    apiStatus: apiStatusConstants.initial,
  }

  componentDidMount() {
    this.getJobsData()
  }

  getFormattedData = data => ({
    companyLogoUrl: data.company_logo_url,
    companyWebsiteUrl: data.company_website_url,
    employmentType: data.employment_type,
    id: data.id,
    title: data.title,
    jobDescription: data.job_description,
    skills: data.skills.map(skill => ({
      name: skill.name,
      imageUrl: skill.image_url,
    })),
    lifeAtCompany: {
      description: data.life_at_company.description,
      imageUrl: data.life_at_company.image_url,
    },
    location: data.location,
    packagePerAnnum: data.package_per_annum,
    rating: data.rating,
  })

  getJobsData = async () => {
    this.setState({apiStatus: apiStatusConstants.inProgress})
    const {match} = this.props
    const {params} = match
    const {id} = params
    const apiurl = `https://apis.ccbp.in/jobs/${id}`
    const jwtToken = Cookies.get('jwt_token')
    const options = {
      headers: {
        authorization: `Bearer ${jwtToken}`,
      },
      method: 'GET',
    }
    const response = await fetch(apiurl, options)
    if (response.ok) {
      const fetchedData = await response.json()
      const updatedData = this.getFormattedData(fetchedData.job_details)
      const updatedSimilarData = fetchedData.similar_jobs.map(job => ({
        companyLogoUrl: job.company_logo_url,
        employmentType: job.employment_type,
        id: job.id,
        jobDescription: job.job_description,
        location: job.location,
        rating: job.rating,
        title: job.title,
      }))
      this.setState({
        jobData: updatedData,
        similarJobsData: updatedSimilarData,
        apiStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({apiStatus: apiStatusConstants.failure})
    }
  }

  renderJobDetailsView = () => {
    const {jobData, similarJobsData} = this.state
    const {
      companyLogoUrl,
      companyWebsiteUrl,
      employmentType,
      jobDescription,
      skills,
      title,
      lifeAtCompany,
      location,
      packagePerAnnum,
      rating,
    } = jobData
    const {description, imageUrl} = lifeAtCompany

    return (
      <div className="job-details-cont">
        <div className="job-item-cont">
          <div className="logo-role-cont">
            <img
              className="company-logo"
              src={companyLogoUrl}
              alt="job details company logo"
            />
            <div className="title-rating-cont">
              <h1 className="title">{title}</h1>
              <div className="star-rating">
                <FaStar className="star" />
                <p className="rating">{rating}</p>
              </div>
            </div>
          </div>
          <div className="details-cont">
            <div className="details-inner-cont">
              <div className="comb-cont">
                <IoLocationSharp className="comb-icon" />
                <p className="comb-info">{location}</p>
              </div>
              <div className="comb-cont">
                <BsBriefcaseFill className="comb-icon" />
                <p className="comb-info">{employmentType}</p>
              </div>
            </div>
            <p className="package-value">{packagePerAnnum}</p>
          </div>
          <hr className="hor-line" />
          <div className="desc-visit-cont">
            <h1 className="job-description-text">Description</h1>
            <div className="visit-cont">
              <a
                className="visit-text"
                href={companyWebsiteUrl}
                rel="noreferrer"
                target="_blank"
              >
                Visit
              </a>
              <FaExternalLinkAlt className="visit-logo" />
            </div>
          </div>
          <p className="job-description">{jobDescription}</p>
          <h1 className="skills-text">Skills</h1>
          <ul className="skills-cont">
            {skills.map(each => (
              <li className="skill-item" key={each.name}>
                <img
                  className="skills-img"
                  src={each.imageUrl}
                  alt={each.name}
                />
                <p className="skills-name">{each.name}</p>
              </li>
            ))}
          </ul>
          <h1 className="lifeAtCompany-text">Life at Company</h1>
          <div className="lac-cont">
            <p className="lac-description">{description}</p>
            <img className="lac-image" src={imageUrl} alt="life at company" />
          </div>
        </div>
        <h1 className="sj-heading">Similar Jobs</h1>
        <ul className="similar-jobs-cont">
          {similarJobsData.map(eachjob => (
            <SimilarJobItem jobdetails={eachjob} key={eachjob.id} />
          ))}
        </ul>
      </div>
    )
  }

  renderFailureView = () => (
    <div className="jobs-failure-view">
      <img
        alt="failure view"
        src="https://assets.ccbp.in/frontend/react-js/failure-img.png"
        className="failure-img"
      />
      <h1 className="failure-heading">Oops! Something Went Wrong</h1>
      <p className="failure-description">
        We cannot seem to find the page you are looking for
      </p>
      <button className="retry-btn" onClick={this.getJobsData} type="button">
        Retry
      </button>
    </div>
  )

  renderLoadingView = () => (
    <div className="products-loader-container" data-testid="loader">
      <Loader type="ThreeDots" color="#0b69ff" height="50" width="50" />
    </div>
  )

  renderJobDetails = () => {
    const {apiStatus} = this.state

    switch (apiStatus) {
      case apiStatusConstants.success:
        return this.renderJobDetailsView()
      case apiStatusConstants.failure:
        return this.renderFailureView()
      case apiStatusConstants.inProgress:
        return this.renderLoadingView()
      default:
        return null
    }
  }

  render() {
    return (
      <>
        <Header />
        <div>{this.renderJobDetails()}</div>
      </>
    )
  }
}
export default JobItemDetails
