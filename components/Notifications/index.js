import React from 'react';

const notifications = [
  {
    name: 'Ellie',
    action: 'joined team developers',
    date: '04 April, 2021',
    time: '04:00 PM',
    avatar: 'https://i.pravatar.cc/40?img=1',
  },
  {
    name: 'Jenny',
    action: 'joined team HR',
    date: '04 April, 2021',
    time: '04:00 PM',
    avatar: 'https://i.pravatar.cc/40?img=2',
  },
  {
    name: 'Adam',
    action: 'got employee of the month',
    date: '03 April, 2021',
    time: '02:00 PM',
    avatar: 'https://i.pravatar.cc/40?img=3',
  },
  {
    name: 'Robert',
    action: 'joined team design',
    date: '02 April, 2021',
    time: '02:00 PM',
    avatar: 'https://i.pravatar.cc/40?img=4',
  },
  {
    name: 'Jack',
    action: 'joined team design',
    date: '01 April, 2021',
    time: '03:00 PM',
    avatar: 'https://i.pravatar.cc/40?img=5',
  },
];

const Notifications = () => {
  return (
    <div className="card mt-3">
      <div className="card-header d-flex justify-content-between align-items-center">
        <h5 className="mb-0">Notifications</h5>
        <button className="btn btn-link btn-sm">View All</button>
      </div>
      <ul
        className="list-group list-group-flush"
        style={{ maxHeight: '310px', overflowY: 'auto' }}
      >
        {notifications.map((note, idx) => (
          <li key={idx} className="list-group-item d-flex align-items-center">
            <img
              src={note.avatar}
              alt={note.name}
              className="rounded-circle me-3"
              width="40"
              height="40"
            />
            <div>
              <p className="mb-1">
                <strong>{note.name}</strong> {note.action}
              </p>
              <small className="text-muted">
                {note.date} | {note.time}
              </small>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Notifications;
