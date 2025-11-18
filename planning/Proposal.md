# Poverty and Crime

## Data

[Choose Data Issue on GitLab](https://gitlab.com/dawson-cst-cohort-2026/520/section3/teams/teamabdullahafsanatin/520-project-khayer-mian-tran/-/issues/2)

1. [Montreal Crimes Data Set](https://donnees.montreal.ca/dataset/actes-criminels) - Data set of Montreal crimes from the years 2015-2025 with locations and date. Will filter to use the year 2021.
2. [Poverty Index per Area in Montreal](https://donnees.montreal.ca/dataset/portrait-thematique-sur-la-pauvrete-2021) - Data set of poverty index split into multiple files for the year of 2021. Will use to filter by age, revenue after tax, and household.
3. [Criminologie générale (Nino Admo)](https://www.cheneliere.ca/fr/criminologie-generale-4e-edition-13287.html) - Book that will be used for the overall story sections in the header and footer

## API

1. /poverty/age - Get poverty data filtered by age
2. /poverty/after_tax - Get poverty data filtered by revenue after tax
3. /poverty/household - Get poverty data filtered by household
4. /crime/2021 - Get Montreal crime data just for the year of 2021

## Visualizations

- A chart - Shows the correlation between poverty and crime in 2021
- A heatmap - Highlights the areas with the highest poverty index
- A map with points - Locations of crimes committed in Montreal

We want to find a correlation between poverty and crime in Montreal using data from the year 2021. Our hypothesis is that areas with a higher poverty index have higher crime rates.

## Views

### Desktop WireFrame
![Desktop WireFrame](WireFrameDraft1.drawio.png)

- Above the fold - Logo, Title, Description of story
- Below the fold - The chart with filters and Interactive heat map

### Mobile WireFrame
![Mobile WireFrame](WireFrameMobile.drawio.png)

- Above the fold - Logo, Title, Description of story
- Below the fold - One chart with hamburger menu for filters and Interactive heat map with more accessible buttons

## Functionality

- Translate french and english
- Filter the chart for different criteria (Either age, revenue after tax, household)
- Toggle either heat on the map or markers
- Hover/click on the map markers to see details of a crime

## Features and Priorities

### Core Features

- The chart and map
- A form asking for location
- Filtering chart
- Toggle options for heatmap
- Responsive design for separate mobile interface
- Logo
- Description and story

### Additional

- Translation between french and english
- Small animations (fade-ins, transitions, etc.)
- Additional chart filters (ex: based on gender)
- Filter crimes based on type and time

## Dependencies

[Dependencies in issue comments](https://gitlab.com/dawson-cst-cohort-2026/520/section3/teams/teamabdullahafsanatin/520-project-khayer-mian-tran/-/issues/5)

- Chart using [Chart.js](https://www.chartjs.org/) or [D3 js library](https://d3js.org)
- Heatmap using [Heatmap.js](https://www.patrick-wied.at/static/heatmapjs/)
- Map points using [React Leaflet](https://www.youtube.com/watch?v=jD6813wGdBA)