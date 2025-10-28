# Project Name
Poverty And Crime

# Contributors

Tin Tran
Abdullah Mian
Afsana Khayer

## Description
This website will explore the correlation or lack thereof between crime and poverty in montreal using charts and maps. The poverty rate is filtered by age range, revenu, household and gender. The user will be able to enter their area in order to see the crime rate and poverty rate where they live.

## Structure

```
client
|- public
|- src
|   |- App.jsx
|   |- Other Components (Crime Preview.jsx)
|   |- App.css
|   |- index.css
|   |- main.jsx
|- index.html
server
|- bin
|   |- www <- Contains script to start the server
|- data
|   |- actes-criminels.csv
|   |- Poverty .xlsx files
|- db
|   |- db.js <- Database class
|- routes
|   |- crimeRouter.js
|   |- povertyRouter.js
|- test
|   |- crime.test.mjs
|   |- loading.test.mjs
|   |- poverty.test.mjs
|- utils
|   |- filereader.mjs
|   |- seed.mjs
|- api.mjs <- Connects all the routes
planning
|- Proposal and Wire Frames
```

## Setup

```
Run install in the root of the project
Run npm run build
```

###  To run the app

```
Run npm run dev or npm run start in the root of the project
```

### Just the client

```
cd client
Start dev server
```

### Just the server

```
cd server
node bin/www
```
