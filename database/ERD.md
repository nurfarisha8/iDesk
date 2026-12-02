# iDesk Database Design

## Users

users
-----
user_id (PK)
name
email
password
created_at

## Study Sessions

study_sessions
-----
session_id (PK)
user_id (FK)
mode
start_time
end_time
duration

## Smartphone Events

smartphone_events
-----
event_id (PK)
session_id (FK)
event_time
event_duration

## Recommendations

recommendations
-----
recommendation_id (PK)
user_id (FK)
message
created_at

## Feedback

feedback
-----
feedback_id (PK)
recommendation_id (FK)
rating
comment
created_at
