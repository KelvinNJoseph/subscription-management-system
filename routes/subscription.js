import {Router} from 'express';

const subscriptionRouter = Router();
subscriptionRouter.get("/upcoming-renewals", (req, res) =>
  res.send({ title: "GET upcoming renewals" })
);
subscriptionRouter.get('/', (req, res) => res.send({title: 'GET all subscriptions'}));
subscriptionRouter.get('/:id', (req, res) => res.send({title: 'GET subscription details'}));
subscriptionRouter.post('/', (req, res) => res.send({title: 'CREATE new subscription'}));
subscriptionRouter.patch('/:id', (req, res) => res.send({title: 'UPDATE subscriptions'}));
subscriptionRouter.delete('/:id', (req, res) => res.send({title: 'DELETE subscriptions'}));
subscriptionRouter.get("/user/:id", (req, res) =>
  res.send({ title: "GET all user subscription" })
);
subscriptionRouter.patch("/:id/cancel", (req, res) =>
  res.send({ title: "CANCEL subscription" })
);


export default subscriptionRouter;