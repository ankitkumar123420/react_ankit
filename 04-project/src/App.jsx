import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Card from './components/Card'
function App() {
  const jobOpenings = [
    {
      brandLogo: "https://i.pinimg.com/736x/35/90/b1/3590b1f6634aa063297f7cfc0531d56c.jpg",
      name: "Google",
      datePosted: "5 days ago",
      post: "Frontend Developer",
      tag1: "Full Time",
      tag2: "Junior Level",
      pay: "$45/hr",
      location: "Bangalore, India",
    },
    {
      brandLogo: "https://i.pinimg.com/736x/15/cf/7f/15cf7f65d56e8fcf16fa08e45ceae81d.jpg",
      name: "Microsoft",
      datePosted: "2 weeks ago",
      post: "Software Engineer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$60/hr",
      location: "Hyderabad, India",
    },
    {
      brandLogo: "https://i.pinimg.com/1200x/cf/11/eb/cf11ebcc0a874e3ad3830431f7b0ab58.jpg",
      name: "Apple",
      datePosted: "1 week ago",
      post: "iOS Developer",
      tag1: "Part Time",
      tag2: "Mid Level",
      pay: "$55/hr",
      location: "Mumbai, India",
    },
    {
      brandLogo: "https://i.pinimg.com/1200x/3a/b5/92/3ab592044ca880f91e97773f739d8398.jpg",
      name: "Amazon",
      datePosted: "3 days ago",
      post: "Backend Engineer",
      tag1: "Full Time",
      tag2: "Junior Level",
      pay: "$50/hr",
      location: "Pune, India",
    },
    {
      brandLogo: "https://i.pinimg.com/1200x/0a/db/09/0adb09b6580d9c13a6fd4af026649940.jpg",
      name: "Meta",
      datePosted: "10 weeks ago",
      post: "React Developer",
      tag1: "Remote",
      tag2: "Senior Level",
      pay: "$70/hr",
      location: "Delhi, India",
    },
    {
      brandLogo: "https://i.pinimg.com/1200x/b6/3c/86/b63c861466a49f4a296806069be7f097.jpg",
      name: "Netflix",
      datePosted: "6 days ago",
      post: "UI/UX Engineer",
      tag1: "Contract",
      tag2: "Mid Level",
      pay: "$65/hr",
      location: "Chennai, India",
    },
    {
      brandLogo: "https://i.pinimg.com/736x/4c/da/0b/4cda0b662effeca9c714884a3bc47ce1.jpg",
      name: "Adobe",
      datePosted: "4 weeks ago",
      post: "Cloud Engineer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$58/hr",
      location: "Noida, India",
    },
    {
      brandLogo: "https://i.pinimg.com/736x/3e/47/d0/3e47d059dbf1f3853787fc0dcb284128.jpg",
      name: "Uber",
      datePosted: "8 days ago",
      post: "Data Analyst",
      tag1: "Internship",
      tag2: "Junior Level",
      pay: "$35/hr",
      location: "Gurgaon, India",
    },
    {
      brandLogo: "https://i.pinimg.com/736x/e6/e7/72/e6e7729fdb771337e9f2b20743aa298a.jpg",
      name: "Intel",
      datePosted: "12 days ago",
      post: "DevOps Engineer",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$52/hr",
      location: "Kolkata, India",
    },
    {
      brandLogo: "https://i.pinimg.com/736x/79/e4/dd/79e4dd782dcf7d08d3d41f286651a37a.jpg",
      name: "NVIDIA",
      datePosted: "9 weeks ago",
      post: "AI Engineer",
      tag1: "Remote",
      tag2: "Senior Level",
      pay: "$80/hr",
      location: "Bangalore, India",
    },
  ];

  return (
    <div className='parent'>
      {jobOpenings.map(function (elem, idx) {
        console.log(idx)
        return <div key = {idx}>
          <Card company={elem.name} post={elem.post} brand={elem.brandLogo} date={elem.datePosted} payment={elem.pay} tag1={elem.tag1} tag2={elem.tag2} location={elem.location} />
     
        </div> })}

    </div>
  )
}

export default App
