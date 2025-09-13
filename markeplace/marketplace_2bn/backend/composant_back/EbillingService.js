// EbillingService.js
// Service pour gérer les appels à l'API Ebilling

const axios = require('axios');
require('dotenv').config();

const EBILLING_BASE_URL = 'https://lab.billing-easy.net/api/v1/merchant/e_bills';
const EBILLING_USERNAME = process.env.EBILLING_USERNAME || '2bni';
const EBILLING_SHAREDKEY = process.env.EBILLING_SHAREDKEY || '8d08402e-714f-445a-bd7d-75c982b54ba8';

function getAuthHeader() {
  const token = Buffer.from(`${EBILLING_USERNAME}:${EBILLING_SHAREDKEY}`).toString('base64');
  return `Basic ${token}`;
}

async function createBill(data) {
  console.log('Appel Ebilling API externe...');
  try {
  // ...existing code...
    const response = await axios.post(
      EBILLING_BASE_URL,
      data,
      {
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'Authorization': getAuthHeader(),
        },
      }
    );
    console.log('Réponse Ebilling:', response ? response.data : response);
    return response ? response.data : response;
  } catch (error) {
    console.error('Catch Ebilling:', error);
    if (error && error.response) {
      console.error('Erreur Ebilling API:', error.response ? error.response.data : error.response);
      return error.response ? error.response.data : error.response;
    } else {
      console.error('Erreur Ebilling:', error ? error.message : error);
      return { error: error ? error.message : error };
    }
  }
}

module.exports = {
  createBill,
};
