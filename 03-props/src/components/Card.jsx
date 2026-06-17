import React from "react";

const Card = (props) => {
  console.log(props.age)
  return (
    <div className="card">
      <img
        src="https://images.unsplash.com/photo-1773538481115-0e05c7c2eaef?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDY2fENEd3V3WEpBYkV3fHxlbnwwfHx8fHw%3D"
        alt=""
      />
      <h1>{props.user}</h1>
      <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit.</p>
      <button>Connet</button>
    </div>
  );
};

export default Card;
