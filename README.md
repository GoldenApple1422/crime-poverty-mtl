# Project Name
Poverty And Crime

# Contributors

Tin Tran
Abdullah Mian
Afsana Khayer

## Description
This website will explore the correlation or lack thereof between crime and poverty in montreal using charts and maps. The poverty rate is filtered by age range, revenu, household and gender. The user will be able to enter their area in order to see the crime rate and poverty rate where they live.

## Screenshots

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
vite
```

### Just the server

```
cd server
node bin/www
```

## Attributions
* **CSV-parse**: Converting CSV text into usable js arrays. Used for our data files
* **Express**: Node.js framework used to serve web routes
* **Mongodb**: NoSQL db used to store our data 
* **Xlsx**: Used to extract data from excel files
* **Chai**: Assertion library to write test cases
* **Mocha**: JS testing framework to run and organize our tests
* **Sinon**: Used for creating spies, mocks and stubs for testing purposes
* **Supertest**: Used to mock our express app
* **React-leaflet**: Used for the map showcasing the crime data around Montreal
* **Leaflet.heat**: Used alongside React-leaflet to display a heatmap
* **Nominatim**: Used to get coordinates given an address