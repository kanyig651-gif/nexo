import { loadStripe } from '@stripe/stripe-js';
import axios from 'axios';

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY);

export const createPaymentIntent = async (amount: number, currency = 'usd') => {
  try {
    const response = await axios.post('/api/create-payment-intent', {
      amount: amount * 100, // Convert to cents
      currency,
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const confirmPayment = async (paymentIntentId: string) => {
  try {
    const stripe = await stripePromise;
    if (!stripe) throw new Error('Stripe not loaded');
    
    const { error } = await stripe.confirmPayment({
      clientSecret: paymentIntentId,
      confirmParams: {
        return_url: window.location.origin + '/payment-success',
      },
    });
    
    if (error) throw error;
  } catch (error) {
    throw error;
  }
};

export const initiateMpesaPayment = async (
  amount: number, 
  phoneNumber: string,
  accountRef: string
) => {
  try {
    const response = await axios.post('/api/mpesa-payment', {
      amount,
      phoneNumber,
      accountRef,
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};