import {Component} from 'react'
import Loader from 'react-loader-spinner'
import Cookies from 'js-cookie'

import {BsSearch} from 'react-icons/bs'

import Header from '../Header'
import Profile from '../Profile'
import JobCard from '../JobCard'
import FilterGroup from '../FilterGroup'

import './index.css'

const employmentTypesList = [
  {
    label: 'Full Time',
    employmentTypeId: 'FULLTIME',
  },
  {
    label: 'Part Time',
    employmentTypeId: 'PARTTIME',
  },
  {
    label: 'Freelance',
    employmentTypeId: 'FREELANCE',
  },
  {
    label: 'Internship',
    employmentTypeId: 'INTERNSHIP',
  },
]

const salaryRangesList = [
  {
    salaryRangeId: '1000000',
    label: '10 LPA and above',
  },
  {
    salaryRangeId: '2000000',
    label: '20 LPA and above',
  },
  {
    salaryRangeId: '3000000',
    label: '30 LPA and above',
  },
  {
    salaryRangeId: '4000000',
    label: '40 LPA and above',
  },
]

const apiConstDetails = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

class Jobs extends Component {
  state = {
    jobsList: [],
    apiStatus: apiConstDetails.initial,
    activeEmploymentTypes: [],
    salaryRange: '',
    searchInput: '',
  }

  componentDidMount() {
    this.getJobs()
  }

  getJobs = async () => {
    this.setState({
      apiStatus: apiConstDetails.inProgress,
    })
    const jwtToken = Cookies.get('jwt_token')
    const {activeEmploymentTypes, salaryRange, searchInput} = this.state
    const empTypes = activeEmploymentTypes.join(',')
    const apiUrl = `https://apis.ccbp.in/jobs?employment_type=${empTypes}&minimum_package=${salaryRange}&search=${searchInput}`
    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: 'GET',
    }
    const response = await fetch(apiUrl, options)
    if (response.ok) {
      const data = await response.json()
      const updatedData = data.jobs.map(eachJob => ({
        companyLogoUrl: eachJob.company_logo_url,
        employmentType: eachJob.employment_type,
        id: eachJob.id,
        jobDescription: eachJob.job_description,
        location: eachJob.location,
        packagePerAnnum: eachJob.package_per_annum,
        rating: eachJob.rating,
        title: eachJob.title,
      }))
      console.log(updatedData)
      this.setState({jobsList: updatedData, apiStatus: apiConstDetails.success})
    } else {
      this.setState({apiStatus: apiConstDetails.failure})
    }
  }

  changeSearchInput = event => {
    this.setState({searchInput: event.target.value})
  }

  enterSearchInput = event => {
    if (event.key === 'Enter') {
      this.getJobs()
    }
  }

  changeEmpTypes = empTypes => {
    this.setState({activeEmploymentTypes: empTypes}, this.getJobs)
  }

  changeSalaryRange = salaryRange => {
    this.setState({salaryRange: String(salaryRange)}, this.getJobs)
  }

  renderJobsListView = () => {
    const {jobsList} = this.state
    const showJobsList = jobsList.length > 0

    return showJobsList ? (
      <ul className="jobs-list">
        {jobsList.map(job => (
          <JobCard jobData={job} key={job.id} />
        ))}
      </ul>
    ) : (
      <div className="no-products-view">
        <img
          src="https://assets.ccbp.in/frontend/react-js/no-jobs-img.png"
          className="no-jobs-img"
          alt="no jobs"
        />
        <h1 className="no-Jobs-heading">No Jobs Found</h1>
        <p className="no-jobs-description">
          We could not find any jobs. Try other filters.
        </p>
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
      <button className="retry-btn" onClick={this.getJobs} type="button">
        Retry
      </button>
    </div>
  )

  renderLoadingView = () => (
    <div className="products-loader-container" data-testid="loader">
      <Loader type="ThreeDots" color="#0b69ff" height="50" width="50" />
    </div>
  )

  renderAllJobs = () => {
    const {apiStatus} = this.state

    switch (apiStatus) {
      case apiConstDetails.success:
        return this.renderJobsListView()
      case apiConstDetails.failure:
        return this.renderFailureView()
      case apiConstDetails.inProgress:
        return this.renderLoadingView()
      default:
        return null
    }
  }

  renderSearchInput = () => {
    const {searchInput} = this.state

    return (
      <div className="search-input-container">
        <input
          value={searchInput}
          type="search"
          className="search-input"
          placeholder="search"
          onChange={this.changeSearchInput}
          onKeyDown={this.enterSearchInput}
        />
        <button
          className="search-btn"
          type="button"
          data-testid="searchButton"
          onClick={this.getJobs}
        >
          <BsSearch className="search-icon" />
        </button>
      </div>
    )
  }

  render() {
    const {salaryRange, activeEmploymentTypes} = this.state
    return (
      <>
        <Header />
        <div className="jobs-app-cont">
          <div className="sm-search-cont">{this.renderSearchInput()}</div>
          <div className="job-components-cont">
            <div className="profile-filter-cont">
              <Profile />
              <FilterGroup
                salaryRange={salaryRange}
                activeEmploymentTypes={activeEmploymentTypes}
                employmentTypesList={employmentTypesList}
                salaryRangesList={salaryRangesList}
                changeSalaryRange={this.changeSalaryRange}
                changeEmpTypes={this.changeEmpTypes}
              />
            </div>
            <div className="s-jobs-cont">
              <div className="lg-search-cont">{this.renderSearchInput()}</div>
              {this.renderAllJobs()}
            </div>
          </div>
        </div>
      </>
    )
  }
}

export default Jobs
