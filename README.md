# Service Marketplace – Data Modeling

## Project Overview

This project focuses on designing a MongoDB data model for a fictional Service Marketplace.

The objective is to define a listing schema, apply validation rules, and test the data using sample records provided in the assignment.

## Technologies Used

- Node.js
- MongoDB
- Mongoose
- JavaScript
- dotenv

## Project Structure

```text
service-marketplace-data-model/
│
├── config/
│   └── db.js
│
├── models/
│   └── Listing.js
│
├── controllers/
│   └── listingController.js
│
├── data/
│   └── listings.js
│
├── validation/
│   └── validation-tests.js
│
├── .env
├── .gitignore
├── package.json
└── README.md
```

*Note: The structure may be updated as the project develops.*

## Dataset Description

The project uses a synthetic dataset containing 24 service marketplace listing records.

The dataset includes the following fields:

| Field | Description |
|---|---|
| listing_id | Synthetic listing identifier |
| provider | Fictional service provider |
| category | Listing category |
| price | Fictional listing price |
| status | Current listing status |

## Data Validation

The schema will define validation rules for the listing fields to ensure that the stored data follows the expected structure.

The assignment includes three validation scenarios:

- **T01 – Normal Input:** Test valid listing data.
- **T02 – Missing or Empty Input:** Test missing or empty field values.
- **T03 – Constraint Violation:** Test values that do not satisfy the defined validation rules.

Actual test results and evidence will be added after running the validation tests.

## Installation and Setup

1. Clone the repository:

```bash
git clone YOUR_REPOSITORY_URL
```

2. Open the project folder:

```bash
cd service-marketplace-data-model
```

3. Install dependencies:

```bash
npm install
```

4. Create a `.env` file in the project root and add your MongoDB connection string:

```env
MONGODB_URI=your_mongodb_connection_string
```

5. Run the project using the command configured in `package.json`.

## Assumptions

- The dataset contains fictional practice records.
- Listing IDs are treated as text.
- Provider and category values represent fictional marketplace data.
- The price field represents a fictional price; no currency or unit is specified in the supplied dataset.
- Validation rules will be based on the assignment's data dictionary and defined schema.

## Limitations

- This project focuses on data modeling and validation.
- It does not implement a complete marketplace application.
- The dataset is limited to the 24 supplied practice records.
- The data is intended for local testing and educational purposes.

## Testing Evidence

Test results, including expected results, observed results, pass/fail status, and supporting evidence, will be documented after execution.

## Project Status

In Progress
