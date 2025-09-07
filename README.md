# Vercel Ping Project

This project is a simple serverless function deployed on Vercel that pings a specified URL and returns the result. 

## Overview

The serverless function is designed to check the availability of a specific URL (`https://n8n-latest-y6ab.onrender.com/`) and respond with a JSON object indicating whether the ping was successful or not.

## Setup Instructions

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd vercel-ping-project
   ```

2. **Install dependencies:**
   Make sure you have Node.js installed. Then run:
   ```bash
   npm install
   ```

3. **Deploy to Vercel:**
   If you haven't already, install the Vercel CLI:
   ```bash
   npm install -g vercel
   ```
   Then run:
   ```bash
   vercel
   ```

## Usage

The serverless function can be accessed via the endpoint provided by Vercel after deployment. It will ping the specified URL and return a JSON response with the status.

## Scheduled Function

This project includes a scheduled function that runs every 10 minutes to automatically ping the specified URL. This ensures that the service is continuously monitored.

## License

This project is licensed under the MIT License.