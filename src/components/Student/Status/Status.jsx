import React, { useEffect, useState } from 'react';
import {
  Timeline,
  TimelineItem,
  TimelineSeparator,
  TimelineConnector,
  TimelineContent,
  TimelineOppositeContent,
  TimelineDot,
} from '@mui/lab';
import { Typography, CircularProgress } from '@mui/material';
import { CheckCircle, UploadFile, Article, AttachMoney } from '@mui/icons-material';
import './Status.css';

const Status = () => {
  const [timelineEvents, setTimelineEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchStatus = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await fetch("http://localhost:5000/api/application/status", {
          headers: { 
            'Authorization': `Bearer ${token}` 
          }
        });
        
        if (!response.ok) {
          throw new Error('Failed to fetch status');
        }
        
        const data = await response.json();
        setTimelineEvents(data.steps || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchStatus();
  }, []);

  if (loading) {
    return (
      <div className="loading-container">
        <CircularProgress />
        <Typography>Loading application status...</Typography>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <Typography color="error">{error}</Typography>
      </div>
    );
  }

  return (
    <div className="timeline-container">
      <Typography variant="h4" className="timeline-title">
        APPLICATION STATUS
      </Typography>
      {timelineEvents.length > 0 ? (
        <Timeline position="alternate">
          {timelineEvents.map((event, index) => (
            <TimelineItem key={index} className="timeline-item">
              <TimelineOppositeContent>
                <Typography className="timeline-date">
                  {new Date(event.date).toLocaleDateString()}
                </Typography>
              </TimelineOppositeContent>
              <TimelineSeparator className="timeline-separator">
                <TimelineDot color={getStatusColor(event.status)}>
                  {getStatusIcon(event.title)}
                </TimelineDot>
                {index < timelineEvents.length - 1 && <TimelineConnector />}
              </TimelineSeparator>
              <TimelineContent>
                <div className="timeline-box">
                  <Typography variant="h6">{event.title}</Typography>
                  <Typography className={`timeline-status ${event.status.toLowerCase()}`}>
                    {event.status}
                  </Typography>
                </div>
              </TimelineContent>
            </TimelineItem>
          ))}
        </Timeline>
      ) : (
        <Typography>No status information available</Typography>
      )}
    </div>
  );
};

// Helper functions
const getStatusIcon = (title) => {
  switch(title.toLowerCase()) {
    case 'registration':
      return <CheckCircle />;
    case 'document upload':
      return <UploadFile />;
    case 'document verified':
      return <Article />;
    case 'payment allocation':
      return <AttachMoney />;
    default:
      return <CheckCircle />;
  }
};

const getStatusColor = (status) => {
  switch(status.toLowerCase()) {
    case 'completed':
      return 'success';
    case 'in progress':
      return 'primary';
    case 'pending':
      return 'grey';
    case 'rejected':
      return 'error';
    default:
      return 'primary';
  }
};

export default Status;