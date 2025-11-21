# Performance of Poverty and Crime in Montreal

## Introduction and Methodology

We gathered data by looking at lighthouse performance results, and network response times in browsers such as Edge, Firefox, Opera GX, and Google Chrome. We have tested many viewport heights such as:
- 1920x1080
- 1440x980
- 768x882
- 452x882
- 320x882

## Baseline Performance

- Around 65 on Lighthouse.
![Initial Lighthouse](/performance_images/initial_lighthouse.png)
- Each api call took around 1-2 full seconds. 
![Initial Caching](/performance_images/initial_caching.png)

## Summary of Changes 

### 1. Compression
    
Lead: Abdullah Mian

Link: https://gitlab.com/dawson-cst-cohort-2026/520/section3/teams/teamabdullahafsanatin/520-project-khayer-mian-tran/-/blob/staging/server/api.mjs?ref_type=heads#L8-L11
    
- The size of static files are significantly lower

- Before
    ![Before Compression](/performance_images/before_compression.png)
    
- After
    ![After Compression](/performance_images/after_compression.png)

### 2. Serverside Caching

Afsana Khayer's Caching Links:

- https://gitlab.com/dawson-cst-cohort-2026/520/section3/teams/teamabdullahafsanatin/520-project-khayer-mian-tran/-/blob/staging/server/routers/crimeRouter.js?ref_type=heads#L53-L58

- https://gitlab.com/dawson-cst-cohort-2026/520/section3/teams/teamabdullahafsanatin/520-project-khayer-mian-tran/-/blob/staging/server/routers/crimeRouter.js?ref_type=heads#L127-143

Abdullah Mian's Caching Links:

- https://gitlab.com/dawson-cst-cohort-2026/520/section3/teams/teamabdullahafsanatin/520-project-khayer-mian-tran/-/blob/staging/server/routers/povertyRouter.js?ref_type=heads#L43-54

- https://gitlab.com/dawson-cst-cohort-2026/520/section3/teams/teamabdullahafsanatin/520-project-khayer-mian-tran/-/blob/staging/server/routers/povertyRouter.js?ref_type=heads#L116-149

Tin Tran's Caching Links:

- https://gitlab.com/dawson-cst-cohort-2026/520/section3/teams/teamabdullahafsanatin/520-project-khayer-mian-tran/-/blob/staging/server/api.mjs?ref_type=heads#L111-121

- https://gitlab.com/dawson-cst-cohort-2026/520/section3/teams/teamabdullahafsanatin/520-project-khayer-mian-tran/-/blob/staging/server/api.mjs?ref_type=heads#L225-L237

- The time it took to receive responses from the api as the client lowered significantly, from around 1 second to a few miliseconds

- Before
    ![Before Caching](/performance_images/initial_caching.png)

- After
    ![After Caching](/performance_images/after_caching.png)
    
### 3. Cache Control

Lead: Abdullah Mian

Link: https://gitlab.com/dawson-cst-cohort-2026/520/section3/teams/teamabdullahafsanatin/520-project-khayer-mian-tran/-/blob/staging/server/api.mjs?ref_type=heads#L53-66

- The time it took to retrieve static files as the client lowered significantly

- Before
    ![Before Cache Control](/performance_images/before_cache_control.png)

- After
    ![After Cache Control](/performance_images/after_cache-control.png)

### 4. Lazy Loading

Abdullah Mian's Lazy Loading Links:

- https://gitlab.com/dawson-cst-cohort-2026/520/section3/teams/teamabdullahafsanatin/520-project-khayer-mian-tran/-/blob/staging/client/src/components/data-charts/ChartsSection.jsx?ref_type=heads#L4-8

- https://gitlab.com/dawson-cst-cohort-2026/520/section3/teams/teamabdullahafsanatin/520-project-khayer-mian-tran/-/blob/staging/client/src/components/data-charts/ChartsSection.jsx?ref_type=heads#L45-57

Tin Tran's Lazy Loading Links:

- https://gitlab.com/dawson-cst-cohort-2026/520/section3/teams/teamabdullahafsanatin/520-project-khayer-mian-tran/-/blob/staging/client/src/components/Map/MapSection.jsx?ref_type=heads#L6-7

- https://gitlab.com/dawson-cst-cohort-2026/520/section3/teams/teamabdullahafsanatin/520-project-khayer-mian-tran/-/blob/staging/client/src/components/Map/MapSection.jsx?ref_type=heads#L98-104

- The total blocking time in lighthouse decreased after adding lazy loading to the charts and map

- Before
    ![Before Lazy Loading](/performance_images/before_lazy.png)

    ![After Lazy Loading](/performance_images/after_lazy.png)

### 5. Fix Layout Shifting

Lead: Afsana Khayer

Links: 

- https://gitlab.com/dawson-cst-cohort-2026/520/section3/teams/teamabdullahafsanatin/520-project-khayer-mian-tran/-/blob/staging/client/src/components/data-charts/chart-style.css?ref_type=heads

- https://gitlab.com/dawson-cst-cohort-2026/520/section3/teams/teamabdullahafsanatin/520-project-khayer-mian-tran/-/blob/staging/client/index.html?ref_type=heads#L8-10

- The performance score of the app has increased in some cases by fixing the layout shifting cause by some font issues. While not all of the layout shifting issues have been fixed, it is a lot better now than when it started.

- Before
    ![Before CLS fix](/performance_images/before_cls_fix.png)

- After
    ![After CLS fix](/performance_images/after_cls_fix.png)

## Conclusion

The changes with the biggest impact are the serverside caching, cache control and layout shifting fixes. Some surprising results include the layout shifting metric on lighthouse still being a bit high, even though there is significantly less layout shifting, and the fact that compression somehow resulted in a lower lighthouse score. The main things learned overall from practicing optimization include how to optimally cache responses from a server in a dynamic way (figuring which keys to use that make the most sense), that performance scores on lighthouse are different depending on where it is hosted, and finally that reducing layout shifting can produce major performance increases.