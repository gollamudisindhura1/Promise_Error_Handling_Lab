# Lab 2 – Promises and Error Handling

## Overview
In this lab, I built a small e-commerce dashboard simulation that uses Promises to fetch data from pretend APIs. The goal was to learn how to work with asynchronous code, handle errors properly, and make the app more reliable when things go wrong.

The project simulates three different API calls:
- Product catalog
- Product reviews
- Sales report
Each API call sometimes fails on purpose so we can practice handling errors.

## Features
1. API Simulator
- I created three async simulation functions:
    - fetchProductCatalog()
    - fetchProductReviews(productId)
    - fetchSalesReport()
Each function sometimes rejects with an error so I can practice handling failures.
2. Custom Error Classes
- I created:
    - NetworkError
    - DataError
These make it easier to understand why something failed.
