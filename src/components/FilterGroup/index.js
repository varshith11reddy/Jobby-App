import './index.css'

const FilterGroup = props => {
  const renderEmploymentTypeFilters = () => {
    const onCheckboxChange = event => {
      const {checked, value} = event.target

      const {activeEmploymentTypes = [], changeEmpTypes} = props

      let updated
      if (checked) {
        updated = [...activeEmploymentTypes, value]
      } else {
        updated = activeEmploymentTypes.filter(id => id !== value)
      }

      changeEmpTypes(updated)
    }
    const {employmentTypesList, activeEmploymentTypes} = props
    return (
      <div className="filters-cont">
        <hr className="horizontal-line" />
        <h1 className="filters-heading">Type of Employment</h1>
        <ul className="filters-List-Cont">
          {employmentTypesList.map(each => (
            <li className="filter-list-item" key={each.employmentTypeId}>
              <input
                type="checkbox"
                id={each.employmentTypeId}
                value={each.employmentTypeId}
                checked={activeEmploymentTypes.includes(each.employmentTypeId)}
                onChange={onCheckboxChange}
              />
              <label className="filter-label" htmlFor={each.employmentTypeId}>
                {each.label}
              </label>
            </li>
          ))}
        </ul>
      </div>
    )
  }
  const renderSalaryRangeFilters = () => {
    const onRadioChange = event => {
      const {changeSalaryRange} = props
      changeSalaryRange(event.target.value)
    }

    const {salaryRangesList, salaryRange} = props
    return (
      <div className="filters-cont">
        <hr className="horizontal-line" />
        <h1 className="filters-heading">Salary Range</h1>
        <ul className="filters-List-Cont">
          {salaryRangesList.map(each => (
            <li className="filter-list-item" key={each.salaryRangeId}>
              <input
                type="radio"
                id={each.salaryRangeId}
                name="salaryRange"
                value={each.salaryRangeId}
                checked={salaryRange === each.salaryRangeId}
                onChange={onRadioChange}
              />
              <label className="filter-label" htmlFor={each.salaryRangeId}>
                {each.label}
              </label>
            </li>
          ))}
        </ul>
      </div>
    )
  }

  return (
    <div className="filter-cont">
      {renderEmploymentTypeFilters()}
      {renderSalaryRangeFilters()}
    </div>
  )
}
export default FilterGroup
