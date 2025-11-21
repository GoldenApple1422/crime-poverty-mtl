# Project Name
Poverty And Crime

# Contributors

Tin Tran
Abdullah Mian
Afsana Khayer

## Description
This website explores the correlation or lack thereof between crime and poverty in Montreal using charts and maps. Poverty rates can be filtered by age range, income and household. Users can enter their area to see the crime rate where they live.

## Screenshots
#### Header component
![image](/uploads/c2da0f26335d0cbda062855ba141888d/image.png){width=900 height=371}

#### Poverty By Household chart
![image](/uploads/dae6e113b72726acc4421eba45c8f471/image.png){width=888 height=600}

#### Poverty By Age chart
![image](/uploads/057b868691af0d887717beffbcfe3c64/image.png){width=900 height=454}

#### Poverty By Age filtered by a neigbourhood
![image](/uploads/f7e86d6c23a72a5cf3f9e799315e6580/image.png){width=852 height=600}

#### Poverty By Income chart
![image](/uploads/24dd56cafcf5b52bba0034504680e8ff/image.png){width=900 height=568}

#### Crime graph
![image](/uploads/7dfbfa8a82a406eccb1c5a2da47d6de5/image.png){width=900 height=558}

#### Crime graph filtered by crime type
![image](/uploads/9196892b750cfad74bd6d85063ffab52/image.png){width=900 height=551}

#### Map
![image](/uploads/1ef24ac908fb8e09da63265e489fd3f1/image.png){width=900 height=583}

#### Footer
![image](/uploads/dd4f76dafa9b965db5b1d25367c36104/image.png){width=900 height=39}

## Screenshots

## Structure
(Used ai for the structure)
```
client
│
├─ dist
│   ├─ assets
│   ├─ index.html
│   └─ vite.svg
│
├─ public
│   ├─ logo.png
│   └─ vite.svg
│
├─ src
│   ├─ assets
│   │   ├─ react.svg
│   │   └─ tracking.png
│   │
│   ├─ components
│   │   │
│   │   ├─ data-charts
│   │   │   ├─ AgeChart.jsx
│   │   │   ├─ AgeChartDescription.jsx
│   │   │   ├─ chart-style.css
│   │   │   ├─ ChartsSection.jsx
│   │   │   ├─ CrimeGraph.jsx
│   │   │   ├─ CrimeGraphDescription.jsx
│   │   │   ├─ HouseholdChart.jsx
│   │   │   ├─ HouseholdChartDescription.jsx
│   │   │   ├─ IncomeChart.jsx
│   │   │   └─ IncomeChartDescription.jsx
│   │   │
│   │   ├─ Footer
│   │   │   ├─ Footer.css
│   │   │   └─ Footer.jsx
│   │   │
│   │   ├─ Map
│   │   │   ├─ AddressSearchSection.jsx
│   │   │   ├─ BoroughBoundary.jsx
│   │   │   ├─ HeatmapLayer.jsx
│   │   │   ├─ Map.css
│   │   │   ├─ Map.jsx
│   │   │   ├─ MapCrimeFilter.jsx
│   │   │   ├─ MapMarker.jsx
│   │   │   └─ MapSection.jsx
│   │   │
│   │   ├─ Analysis.jsx
│   │   ├─ FadeOnScroll.jsx
│   │   └─ Header.jsx
│   │
│   ├─ fetch_api.js
│   ├─ App.jsx
│   ├─ App.css
│   ├─ index.css
│   └─ main.jsx
│
├─ .eslintrc.js
├─ package-lock.json
├─ package.json
├─ index.html
└─ vite.config.js


server
│
├─ bin
│   └─ www
│
├─ db
│   └─ db.js
│
├─ public
│   └─ index.html
│
├─ routes
│   ├─ crimeRouter.js
│   └─ povertyRouter.js
│
├─ test
│   ├─ crime.test.mjs
│   ├─ loading.test.mjs
│   └─ poverty.test.mjs
│
├─ utils
│   ├─ filereader.mjs
│   └─ seed.mjs
│
├─ api.mjs
├─ package-lock.json
├─ package.json
└─ .env


planning
└─ Proposal and Wire Frames


```

## Deployed URLS

- [AWS Deployment](http://3.99.160.21)
- [Render Deployment](https://poverty-and-crime-in-montreal.onrender.com)

### To redeploy

- Render
    - Automatically updates with each merge to the staging branch.
- AWS
    - Run `npm run build` in root locally
    - Zip needed files (client/dist/build, server directory) OR go to the job results of the pushed changes and get the build-app-archive tar artifact then send to instance ip

        ```scp -r -i 2025-520-yourname.pem <file_to_copy> bitnami@<aws instance ip>:~```

    - SSH into the AWS instance
    - Unzip project
    - Add `DB=prod` into .env
    - cd into the server directory and run `NODE_ENV=production PORT=3001 pm2 start bin/www`

## Setup

```
npm run install
npm run build
```

###  To run the app

```
npm run dev 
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

## Data

1. [Montreal Crimes Data Set](https://donnees.montreal.ca/dataset/actes-criminels) - Data set of Montreal crimes from the years 2015-2025 with locations and date. Will filter to use the year 2021.
2. [Poverty Index per Area in Montreal](https://donnees.montreal.ca/dataset/portrait-thematique-sur-la-pauvrete-2021) - Data set of poverty index split into multiple files for the year of 2021. Will use to filter by age, revenue after tax, and household.

## Attributions
* **CSV-parse**: Converting CSV text into usable js arrays. Used for our data files
* **Express**: Node.js framework used to serve web routes
* **Mongodb**: NoSQL db used to store our data 
* **Xlsx**: Used to extract data from excel files
* **Chai**: Assertion library to write test cases
* **Mocha**: JS testing framework to run and organize our tests
* **Sinon**: Used for creating spies, mocks and stubs for testing purposes
* **Supertest**: Used to mock our express app
* **React-leaflet**: Displays interactive maps of Montreal with crime data.
* **Leaflet.heat**: Renders heatmaps on top of Leaflet maps.
* **Nominatim**: Converts addresses into coordinates for mapping.
* **Chart.js**: Generates interactive charts.
* **Supertest**: Used to mock our express app
* **react-chartjs-2**:React wrapper for Chart.js to use in components.
* **React-leaflet**: Used for the map showcasing the crime data around Montreal
* **Leaflet.heat**: Used alongside React-leaflet to display a heatmap
* **Nominatim**: Used to get coordinates given an address
* **Represent.OpenNorth.ca**: Used to get the boundaries for all the boroughs
* **bundlesize2**: Used to compress the rendered project.
* **swagger**: Used for route documentation 


## Sources
The logo was made with the free images available in canva


