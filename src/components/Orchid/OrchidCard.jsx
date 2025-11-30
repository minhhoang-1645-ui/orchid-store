import React, { useState } from 'react';
import { Card, Button } from 'react-bootstrap';
import { FaHeart, FaStar } from 'react-icons/fa';
import { Link } from 'react-router';


const OrchidCard = ({ orchid }) => {
  const [likes, setLikes] = useState(orchid.numberOfLike || 0);
  const [liked, setLiked] = useState(false);
  const [rating, setRating] = useState(orchid.rating || 0);

  const handleLike = () => {
    if (!liked) {
      setLikes(likes + 1);
      setLiked(true);
    } else {
      setLikes(likes - 1);
      setLiked(false);
    }
  };

  const handleStarClick = (starIndex) => {
    setRating(starIndex + 1);
  };

  return (
    <Card className="orchid-modern-card shadow-sm d-flex flex-column h-100 w-100 p-1">
      <div className="orchid-modern-img-wrapper">
        <Card.Img variant="top" src={orchid.image} alt={orchid.name} className="orchid-modern-img" />
        <Button
          variant={liked ? 'danger' : 'light'}
          size="sm"
          className="orchid-modern-like"
          onClick={handleLike}
        >
          <FaHeart />
        </Button>
      </div>
      <div className="orchid-modern-info flex-grow-1 d-flex flex-column justify-content-between p-3">
        <div className="d-flex align-items-center justify-content-between mb-1">
          <span className="orchid-modern-title">{orchid.name}</span>
          <span className="orchid-modern-stars">
            {[...Array(5)].map((_, i) => (
              <FaStar
                key={i}
                onClick={() => handleStarClick(i)}
                style={{
                  color: i < rating ? '#ffc107' : '#e4e5e9',
                  fontSize: '1.1rem',
                  cursor: 'pointer',
                  marginLeft: 2
                }}
                aria-label={`Rate ${i + 1} star${i === 0 ? '' : 's'}`}
              />
            ))}
          </span>
        </div>
        <div className="orchid-modern-area text-muted mb-2">{orchid.origin}</div>
        <div className="d-flex align-items-center justify-content-between mt-auto pt-1">
          <Link to={`/orchid/${orchid.id}`} className="text-decoration-none">
            <Button variant="primary" size="sm" className="px-3">
              View Detail
            </Button>
          </Link>
          <span className="ms-2 orchid-modern-likes">{likes} Likes</span>
        </div>
      </div>
    </Card>
  );
};

export default OrchidCard; 