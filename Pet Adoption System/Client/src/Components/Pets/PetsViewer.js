import React from 'react';
import { useNavigate } from 'react-router-dom';
import { formatDistanceToNow } from 'date-fns';
import './Pets.css'; // Import the new modern CSS

const PetsViewer = (props) => {
  const navigate = useNavigate();

  const handleAdopt = () => {
    navigate('/adopt-form', { state: { pet: props.pet } });
  };

  const formatTimeAgo = (updatedAt) => {
    const date = new Date(updatedAt);
    return formatDistanceToNow(date, { addSuffix: true });
  };

  return (
    <div className='modern-pet-card'>
      <div className='modern-pet-card-pic'>
        <img src={`http://localhost:5000/images/${props.pet.filename}`} alt={props.pet.name} />
      </div>
      <div className='modern-pet-card-details'>
        <h2>{props.pet.name}</h2>
        <div className='pet-badges'>
          <span className='pet-badge'><i className="fa fa-paw"></i> {props.pet.type}</span>
          <span className='pet-badge pet-badge-age'><i className="fa fa-clock-o"></i> {props.pet.age}</span>
        </div>
        <div className='pet-location'>
          <i className="fa fa-map-marker" style={{ color: '#fea034' }}></i> {props.pet.area}
        </div>
        <p className='pet-time'>{formatTimeAgo(props.pet.updatedAt)}</p>
      </div>
      <div className='modern-show-interest-btn'>
        <button onClick={handleAdopt}>Show Interest <i className="fa fa-heart"></i></button>
      </div>
    </div>
  );
};

export default PetsViewer;
