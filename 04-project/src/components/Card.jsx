import React from 'react'

const card = (props) => {
   
  return (
      <div className="card">
          <div className="navcard">
            <div className="img">
            <img src= {props.brand} />
          </div>
          <div className="save">
            <h4>Saved</h4>
            <i class="ri-save-fill"></i>
          </div>
          </div>
          <div className="top">
            <h3>{props.company}</h3>
            <h5>{props.date}</h5>
          </div>
          <div className="center">
            <h2>{props.post}</h2>
          </div>
          <div className="twobox">
            <div className="box1"><h4> {props.tag1}</h4></div>
            <div className="box2"><h4>{props.tag2}</h4></div>
          </div>
          <div className="footer">
              <div className="line"></div>
            <div className="footercontent">
              <div className="leftF">
              <div className="Fup">
                <h3>{props.payment}</h3>
              </div>
              <div className="Fd">
                <h4>{props.location}</h4>
              </div>
            </div>
            <div className="rightF">
              <button>Apply Now</button>
            </div>
            </div>
          </div>
        </div>
  )
}

export default card