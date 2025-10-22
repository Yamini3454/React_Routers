import React from 'react'
import { useLoaderData, useParams } from 'react-router-dom'

const JobDetails = () => {

  const jobDetails = useLoaderData()
  return (
    <div className='job-details'>
      <p><b>Job Title: </b>{jobDetails.title}</p>
      <p><b>Salary: </b>{jobDetails.salary}</p>
      <p><b>Job Location: </b>{jobDetails.location}</p>
      <p><b>Description: </b>We are seeking a skilled Data Scientist to analyze large datasets,
       build predictive models, and generate actionable insights to support business decisions. 
       The ideal candidate should be proficient in data analysis, machine learning, and statistical modeling, 
       with strong programming skills in Python or R.</p>
      <button>Apply Now</button>
    </div>
  )
}

export default JobDetails

export const jobDetailsLoader = async ({params}) => {
  const {id} = params;
  const res = await fetch('http://localhost:5000/jobs/' + id);
  if(!res.ok){
    throw Error("Could not found the jobDetails")
  }
  return res.json();
}