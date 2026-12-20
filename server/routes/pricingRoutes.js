import express from 'express';
import {
    getDeliveryEta,
    getFuelEstimate,
    getInsurancePlans,
    getLateFeeEstimate,
    getQuote,
    getRefundEstimate,
} from '../controllers/pricingController.js';

const pricingRouter = express.Router();

pricingRouter.post('/quote', getQuote);
pricingRouter.get('/insurance-plans', getInsurancePlans);
pricingRouter.post('/refund-estimate', getRefundEstimate);
pricingRouter.post('/late-fee-estimate', getLateFeeEstimate);
pricingRouter.get('/fuel-estimate', getFuelEstimate);
pricingRouter.get('/delivery-eta', getDeliveryEta);

export default pricingRouter;
