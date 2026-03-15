// components/TopCards.js
import React from 'react';

const cards = [
  {
    title: 'Top 10',
    subtitle: 'Position in Dribbble',
    value: '20%',
    change: '20% Increase from Last Week',
    color: 'bg-warning text-dark',
  },
  {
    title: '26 ',
    subtitle: 'From Last Month',
    value: 'New employees onboarded',
    change: '15% Increase from Last Month',
    color: 'bg-success text-white',
  },
  {
    title: '500',
    subtitle: 'From Last Week',
    value: 'New Clients Approached ',
    change: '5% Increase from Last Week',
    color: 'bg-info ',
  },
];

const TopCards = () => (
  <div className="row mb-4 d-flex flex-column gap-2">
    {cards.map((card, idx) => (
      <div key={idx} className="col-12">
        <div className={`p-3 rounded ${card.color}`}>
          <h5 className="text-center">{card.title}</h5>
          <h5 className="mb-1 text-center">{card.subtitle}</h5>
          <p className="text-center">{card.change}</p>
        </div>
      </div>
    ))}
  </div>
);

export default TopCards;
