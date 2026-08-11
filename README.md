# RejectIQ – Rejection / Rework Loss Tracker

A pilot-ready multi-company manufacturing quality-loss tracker for MSMEs.

## Included MVP

- Email/password login
- Multi-company data model
- PostgreSQL Row Level Security (RLS)
- Machine / operator / part / rejection-reason masters
- Production entry
- Quantity validation: Good + Reject + Rework = Produced
- Rejection reason entry
- Rework recovery / scrap entry
- Rework labour + machine cost fields
- Dashboard with production, rejection, rework and estimated reject loss
- CSV report export
- Responsive browser UI for PC / tablet / mobile

## Technology

- Next.js App Router
- React
- TypeScript
- Supabase Auth + PostgreSQL
- Vercel deployment

---

# 1. Prerequisites

Install:

- Node.js 20.9 or newer
- npm
- Git (recommended)
- A Supabase account
- A Vercel account for deployment

# 2. Create Supabase project

1. Create a new Supabase project.
2. Open **SQL Editor**.
3. Copy and run `supabase/schema.sql`.
4. Go to **Authentication > Users**.
5. Create the first admin user with email + password.
6. Copy that user's UUID.
7. Open `supabase/bootstrap.sql`.
8. Replace `PUT-AUTH-USER-UUID-HERE` with the UUID.
9. Run the bootstrap SQL.

This creates:
- one demo company
- admin profile
- two machines
- two operators
- two parts
- common rejection reasons

# 3. Get Supabase environment keys

In Supabase:

**Project Settings > API**

Copy:
- Project URL
- anon/public key

Create `.env.local` in the project root:

```env
NEXT_PUBLIC_SUPABASE_URL=https://YOUR-PROJECT.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR-ANON-KEY
```

Never put the Supabase service-role key in browser code.

# 4. Local installation

```bash
cd rejectiq-mvp
npm install
npm run dev
```

Open:

```text
http://localhost:3000
```

Sign in with the user created in Supabase Authentication.

# 5. First factory configuration

After login:

1. Open **Setup**
2. Add machines
3. Add operators
4. Add parts
5. Enter material cost / pc
6. Enter process cost / pc
7. Add rejection reasons

Then:

1. Production > add production
2. Rejections > split rejection by reason
3. Rework > enter recovered/scrap quantities and rework costs
4. Dashboard > review metrics
5. Reports > export CSV

# 6. Current loss logic

Dashboard estimated rejection loss:

```text
Unit Cost = Material Cost + Process Cost
Reject Loss = Reject Qty × Unit Cost
```

Rework cost captured separately:

```text
Rework Cost = Labour Cost + Machine Cost
```

For production use, add:
- tool cost
- power cost
- overhead allocation
- scrap recovery value
- subcontract rework
- inspection cost

Then calculate Cost of Poor Quality (COPQ):

```text
COPQ =
Reject Loss
+ Rework Labour
+ Rework Machine Cost
+ Inspection / Sorting Cost
+ External Rework Cost
- Scrap Recovery Value
```

# 7. Multi-company security

Every business record contains `company_id`.

Supabase RLS policies allow an authenticated user to read/write only rows whose `company_id` matches the user's `profiles.company_id`.

Before production rollout, add stricter role permissions:
- Operator: create production only
- Supervisor: production + rejection
- Quality: rejection, rework, CAPA
- Owner/Admin: full read + setup

# 8. Deploy to Vercel

Recommended path:

1. Push this project to GitHub.
2. In Vercel choose **Add New > Project**.
3. Import the GitHub repository.
4. Add environment variables:

```text
NEXT_PUBLIC_SUPABASE_URL
NEXT_PUBLIC_SUPABASE_ANON_KEY
```

5. Deploy.

For future Git pushes, Vercel can create new deployments automatically.

# 9. Production checklist

Before real customer usage:

- Create separate test and production Supabase projects
- Configure branded domain
- Enable HTTPS (Vercel does this on hosted deployment)
- Set Supabase authentication settings
- Add password reset workflow
- Add role-based RLS
- Add audit log table
- Add database backup policy
- Add database migration process
- Add error monitoring
- Add terms/privacy policy
- Validate production quantity and rejection/rework split
- Restrict deletion of historical quality records
- Train operators and supervisors
- Run a 30-day pilot

# 10. Recommended 30-day pilot

## Week 1
- Masters
- Production entry
- Operator usability
- Validate data entry against physical production register

## Week 2
- Rejection reasons
- Rework
- Cost assumptions
- Quality team validation

## Week 3
- Dashboard
- Machine-wise / part-wise / reason-wise analysis
- Identify top 3 recurring losses

## Week 4
- Compare loss against baseline
- Customer feedback
- Fix workflow
- Decide paid rollout

# 11. V2 roadmap

Do not add everything before the pilot.

Recommended order:

1. Date filters
2. Part-wise and machine-wise charts
3. Reason-wise Pareto analysis
4. Rejection photo upload
5. QR machine / job scan
6. Alerts when reject % crosses threshold
7. CAPA workflow
8. Approval workflow
9. Excel bulk import
10. PDF monthly report
11. WhatsApp/email alerts
12. ERP/API integration
13. Multi-plant support
14. AI recurring-defect detection
15. Predictive root-cause suggestions

# 12. Final product positioning

Do not sell it as another ERP.

Position:

**RejectIQ – Quality Loss Intelligence for MSMEs**

Core message:

> Find where production profit is leaking through rejection, rework and scrap.

Core workflow:

```text
Production
  ↓
Reject / Rework
  ↓
Reason
  ↓
₹ Loss
  ↓
Root Cause
  ↓
Corrective Action
  ↓
Savings
```

# 13. Important limitations of this MVP

This source is a pilot-ready starter, not a certified enterprise QMS.

It does not yet include:
- ISO 9001 controlled-document workflows
- CAPA approvals
- gauge/calibration management
- SPC
- full traceability
- ERP/MES connectors
- role-specific write restrictions
- immutable audit trail
- automated backups / restore testing
- advanced costing
- AI

Those should be introduced after real factory validation.
