# RejectIQ Project Model

## Users

Admin / Owner
- Dashboard
- Reports
- Setup
- All quality data

Quality
- Rejection
- Rework
- Analysis

Supervisor
- Production
- Rejection

Operator
- Production entry

## Data flow

Company
  ├── Users
  ├── Machines
  ├── Operators
  ├── Parts
  ├── Rejection Reasons
  └── Production Entries
       ├── Rejection Entries
       └── Rework Entries

## Core KPIs

- Produced quantity
- Good quantity
- Reject quantity
- Rework quantity
- Reject %
- Rework %
- Reject loss ₹
- Rework cost ₹
- Scrap quantity
- Recovery rate

## Phase 2 entities

- customers
- jobs
- shifts
- defect photos
- thresholds
- alerts
- corrective_actions
- audit_logs

## Phase 3

- CAPA
- Pareto
- SPC
- QR scan
- WhatsApp alerts
- ERP connector
- AI recurring defect detection
