import {Router} from 'express';
import { createSubscription, getUserSubscriptions, getSubscriptions, getSubscription,  updateSubscription, cancelSubscription, deleteSubscription, getUpcomingRenewals } from '../controllers/subscription.js';

const subscriptionRouter = Router();
subscriptionRouter.get("/upcoming-renewals", getUpcomingRenewals);
subscriptionRouter.get('/', getSubscriptions);
subscriptionRouter.get('/:id', getSubscription);
subscriptionRouter.post('/', createSubscription);
subscriptionRouter.patch('/:id', updateSubscription);
subscriptionRouter.delete('/:id', deleteSubscription);
subscriptionRouter.get("/user/:id", getUserSubscriptions);
subscriptionRouter.patch("/:id/cancel", cancelSubscription);


export default subscriptionRouter;