import {IoLocationSharp} from 'react-icons/io5'
import {BsBriefcaseFill} from 'react-icons/bs'
import {FaStar} from 'react-icons/fa'

import './index.css'

const SimilarJobItem = props => {
  const {jobdetails} = props
  const {
    companyLogoUrl,
    employmentType,
    jobDescription,
    location,
    title,
    rating,
  } = jobdetails

  return (
    <li className="sim-job-cont">
      <div className="logo-role-cont">
        <img
          className="company-logo"
          src={companyLogoUrl}
          alt="similar job company logo"
        />
        <div className="title-rating-cont">
          <h1 className="title">{title}</h1>
          <div className="star-rating">
            <FaStar className="star" />
            <p className="rating">{rating}</p>
          </div>
        </div>
      </div>

      <h1 className="job-description-text">Description</h1>
      <p className="job-description">{jobDescription}</p>

      <div className="sim-details-cont">
        <div className="comb-cont">
          <IoLocationSharp className="comb-icon" />
          <p className="comb-info">{location}</p>
        </div>
        <div className="comb-cont">
          <BsBriefcaseFill className="comb-icon" />
          <p className="comb-info">{employmentType}</p>
        </div>
      </div>
    </li>
  )
}
export default SimilarJobItem
