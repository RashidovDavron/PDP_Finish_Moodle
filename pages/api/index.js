export default function handler(req, res) {
  res.status(200).json({
    teamsStrength: [
      { team: 'Engineering', members: 12 },
      { team: 'Marketing', members: 8 },
      { team: 'Design', members: 5 },
    ],
    projectDeliveries: [
      { project: 'Website Redesign', status: 'On Time' },
      { project: 'Mobile App', status: 'Delayed' },
      { project: 'Marketing Campaign', status: 'Completed' },
    ],
  });
}
