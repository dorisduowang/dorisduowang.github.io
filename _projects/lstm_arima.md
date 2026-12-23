---
layout: page
title: LSTM vs. ARIMA for Gold Forecasting
description: Could a neural network forecast gold returns more accurately than a time series model?
img: # TODO: assets/img/project_lstm.jpg
importance: 5
category: coursework
---

## Forecast comparison

I compared ARIMA and LSTM models using daily US-dollar gold prices from January 2000 through April 2020. I transformed prices into log returns and used the same preprocessing and evaluation dates for each model. I varied the model settings in Python and compared mean absolute error and root mean squared error.

Neither approach reliably forecast returns in this exercise. The short evaluation period limits what the comparison can tell us about performance in other markets or years.

[Read the published paper](https://doi.org/10.54691/bcpbm.v38i.4123)

## Deliverables

- 5,000-word technical report comparing ARIMA interpretability with LSTM flexibility
- Visual diagnostics, error analysis, and model-failure assessment
