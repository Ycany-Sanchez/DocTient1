# DocTient

A Django web app for tracking patient vitals, medications, and doctor-patient check-ins, backed by PostgreSQL on Supabase.

Built for my final project.

## What it does

**Patients**
- Log blood pressure, heart rate, SpO2, temperature, and weight
- View vital history charts and danger/warning thresholds
- Check active prescriptions and mark daily doses as taken
- Message doctors and view doctor notes/recommendations
- Update profile details (DOB, height, weight, contact info) and toggle dark mode or email alerts

**Doctors**
- Add or remove patients from their roster and search the patient list
- Open a patient's chart to view vitals, prescribe or edit medications, and leave notes
- View cohort reports (risk triage, medication adherence, min-max spreads) and export to CSV
- Message patients directly and set availability status

## Stack

- Python / Django 6.1
- PostgreSQL (Supabase)
- Plain HTML, CSS, and vanilla JavaScript (no frontend framework)

## Project layout

The Django project lives inside the `DocTient/` folder:

- `DocTient/config/` - settings, URLs, WSGI/ASGI
- `DocTient/apps/clinic/` - database models (`PatientProfile`, `DoctorProfile`, `VitalSign`, `Medication`, `MedicationLog`, `DoctorNote`, `DoctorPatientConnection`, `Message`) and management commands
- `DocTient/apps/home/` - patient and doctor dashboards
- `DocTient/apps/reports/` - reports, triage board, and CSV export
- `DocTient/apps/messaging/` - doctor-patient messaging
- `DocTient/apps/login/`, `register/`, `user_profile/`, `user_settings/` - auth, profiles, and preferences
- `DocTient/templates/` and `DocTient/static/` - templates, CSS, and JS

## Running locally

1. Set up a virtual environment and install dependencies:

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -r DocTient/requirements.txt
```

2. Create `DocTient/.env` from `DocTient/.env.example` and add your Supabase `DATABASE_URL`:

```bash
cp DocTient/.env.example DocTient/.env
```

3. Run migrations and load the sample data:

```bash
cd DocTient
python manage.py migrate
python manage.py seed_doctient_data
```

4. Start the server:

```bash
python manage.py runserver
```

Then open `http://127.0.0.1:8000/login/` and register a patient or doctor account.

## Tests

To run the test suite locally without touching Supabase (falls back to SQLite):

```bash
cd DocTient
DATABASE_URL="" python manage.py test
```
