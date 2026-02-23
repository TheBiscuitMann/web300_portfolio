// import React from "react";

// const WorkItems = ({ item }) => {
//   return (
//     <div className="work__card" key={item.id}>
//       <img src={item.image} alt="" className="work__img" />
//       <h3 className="work__title">{item.title}</h3>
//       <a href="#" className="work__button">
//         Read More
//         <i className="bx bx-right-arrow-alt work__button-icon"></i>
//       </a>
//     </div>
//   );
// };

// export default WorkItems;

import React, { useState } from "react";

const WorkItems = ({ item }) => {
  const [toggleState, setToggleState] = useState(0);

  const toggleTab = (index) => {
    setToggleState(index);
  };

  return (
    <div className="work__card" key={item.id}>
      <img src={item.image} alt="" className="work__img" />
      <h3 className="work__title">{item.title}</h3>
      <span className="work__button" onClick={() => toggleTab(1)}>
        Read More
        <i className="bx bx-right-arrow-alt work__button-icon"></i>
      </span>
      <div className={toggleState === 1 ? "work__modal active-modal" : "work__modal"}>
        <div className="work__modal-content">
          <i onClick={() => toggleTab(0)} className="bx bx-x work__modal-close"></i>

          <h3 className="work__modal-title">{item.title}</h3>
          <p className="work__modal-description">
            {item.description}
          </p>

          <ul className="work__modal-list">
            <li className="work__modal-item">
              <i className="bx bx-check-circle work__modal-icon"></i>
              <p className="work__modal-info">
                Developed as part of my CS studies at Metropolitan University.
              </p>
            </li>

            <li className="work__modal-item">
              <i className="bx bx-check-circle work__modal-icon"></i>
              <p className="work__modal-info">
                Focused on clean code and efficient implementation.
              </p>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default WorkItems;