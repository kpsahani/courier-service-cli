---

# 📦 Courier Service Challenge

A **clean, production-ready** solution to the *Everest Engineering Courier Service Coding Challenge*.
This tool **calculates delivery costs** and **estimates delivery times** for packages while following **SOLID principles**, **TDD**, and **clean, extensible design patterns**.

---

## ✨ What’s Inside

* **💰 Smart Delivery Cost Calculation**

  * Formula: `Base Cost + (Weight × 10) + (Distance × 5)`
  * Dynamic discounts via **Strategy Pattern** (`OFR001`, `OFR002`, `OFR003`).

* **🚐 Vehicle Scheduling Engine**

  * **Priority Queue (min-heap)** assigns the earliest-available vehicle.
  * Groups packages by vehicle capacity with **tie-breaking rules**:

    1. Maximize number of packages.
    2. Maximize total weight.
    3. Maximize longest distance.
  * Accurate **delivery time estimation** (two-decimal precision).

* **🧱 Clean Architecture**

  * SOLID, modular services and models.
  * Strategy Pattern for offers, Priority Queue for scheduling.
  * Fully tested with **Jest** (unit + integration).

* **⚠ Robust Error Handling**

  * Invalid or malformed inputs are caught with clear, actionable errors.

---

## 🗂️ Project Structure

```
courier-service/
├── src/
│   ├── cli/           # CLI main folder
│   ├── models/        # Package, Vehicle models
│   ├── offers/        # Offer strategy implementations
│   ├── services/      # CostCalculator, DeliveryScheduler
│   ├── utils/         # Input parsing helpers
│   └── app.ts         # CLI entry point
├── tests/                   # Jest unit & integration tests
├── input.txt                # Sample input
├── sample_input2.txt        # Extended sample input
├── README.md                # Documentation
├── ROADMAP.md               # Design & implementation steps
├── package.json
├── tsconfig.json
├── jest.config.js
├── .eslintrc.js
├── .prettierrc
└── .gitignore
```

---

## ⚙️ Getting Started

```bash
# Clone the repository
git clone <your-repo-url>
cd courier-service

# Install dependencies
npm install

# Run directly with TypeScript (dev mode)
npm run dev 
#or
npm run dev < sample_input2.txt

# Build and execute
npm run build
npm start < input.txt

# Run tests
npm test

# Lint and format code
npm run lint
```

---

## 📥 Input Format

```
base_delivery_cost no_of_packages
pkg_id weight distance offer_code
...
no_of_vehicles max_speed max_carriable_weight
```

**Example:**

```
100 3
PKG1 5 5 OFR001
PKG2 15 5 OFR002
PKG3 10 100 OFR003
2 70 200
```

---

## 📤 Output Format

```
pkg_id discount total_cost [estimated_delivery_time]
```

**Example Output:**

```
PKG1 0 175 3.98
PKG2 0 275 1.78
PKG3 35 665 1.42
```

---

## 🧪 Testing

* **Unit Tests**:

  * Cost calculations and discount logic.
  * Vehicle scheduling and grouping.

* **Integration Tests**:

  * Full end-to-end scenarios.

Run all tests:

```bash
npm test
```

---

## 🏗 Design Highlights

1. **SOLID Principles** → Each service has a single, clear responsibility.
2. **Strategy Pattern** → Adding new offers is as simple as creating a new strategy.
3. **Priority Queue** → Efficiently selects the earliest available vehicle for scheduling.
4. **Clean Code Practices** → Clear naming, modular structure, no "god classes".
5. **TDD-Driven** → Core logic is verified before implementation.
6. **Extensible** → Easy to evolve into an API or integrate with a database.

---

## 📝 Assumptions

* Only one offer can apply per package.
* If a package exceeds vehicle capacity, its delivery time is reported as `-1`.
* Delivery times are rounded to **two decimal places**.
* Inputs are validated but assumed to be mostly well-formed.

---
