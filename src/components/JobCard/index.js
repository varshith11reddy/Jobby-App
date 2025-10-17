import {Link} from 'react-router-dom'

import {FaStar} from 'react-icons/fa'
import {IoLocationSharp} from 'react-icons/io5'
import {BsBriefcaseFill} from 'react-icons/bs'

import './index.css'

const JobCard = props => {
  const {jobData} = props
  const {
    companyLogoUrl,
    employmentType,
    id,
    jobDescription,
    location,
    packagePerAnnum,
    rating,
    title,
  } = jobData

  return (
    <Link className="link-item" to={`/jobs/${id}`}>
      <li className="jobCard-cont">
        <div className="logo-role-cont">
          <img
            className="company-logo"
            src={companyLogoUrl}
            alt="company logo"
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
        <h1 className="job-description-text">Description</h1>
        <p className="job-description">{jobDescription}</p>
      </li>
    </Link>
  )
}
export default JobCard
