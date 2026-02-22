#!/usr/bin/env bash

xcrun simctl ui booted appearance dark

xcrun simctl status_bar booted override \
    --time "9:41" \
    --dataNetwork wifi \
    --wifiMode active \
    --wifiBars 3 \
    --cellularMode active \
    --cellularBars 3 \
    --batteryState discharging \
    --batteryLevel 100
