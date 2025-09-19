import { StatusCodes } from "http-status-codes";
import Subscription from "../models/subscription.js";
import { workflowClient } from "../config/upstash.js";
import { SERVER_URL } from "../config/env.js";
export const createSubscription = async (req, res, next) =>{
    try {
        const subscription = await Subscription.create({...req.body, user: req.user._id});

        let workflowId = null;
        try {
            const workflow = await workflowClient.trigger({
                url:   `${SERVER_URL}/api/v1/workflows/subscription/reminder`,
                body: {
                    subscriptionId: subscription._id
                },
                headers: {
                    'content-type': 'application/json'
                },
                retries: 0
            });
            
            console.log('Workflow trigger response:', JSON.stringify(workflow, null, 2));
            workflowId = workflow?.id || workflow?.workflowId || workflow?.workflowRunId || null;
        } catch (workflowError) {
            console.error('Workflow trigger failed:', workflowError);
            workflowId = 'workflow-failed';
        }
        
        res.status(StatusCodes.CREATED).json({
          success: true,
          data: {
            ...subscription.toObject(),
            workflowId: workflowId || 'workflow-triggered'
          },
        });
        
    } catch (error) {
        next(error);
    }
}

export const getUserSubscriptions = async(req, res, next) => {
    try {
        if(req.user.id !== req.params.id){
           return res.status(StatusCodes.UNAUTHORIZED).json({
             success: false,
             message: "Unauthorized",
           });
        }
        const subscriptions = await Subscription.find({user: req.params.id});
        res.status(StatusCodes.OK).json({
            success: true,
            data: subscriptions
        })
        
    } catch (error) {
       next(error);
    }
}

export const getSubscriptions = async(req, res, next) => {
    try {
        const subscriptions = await Subscription.find();
        res.status(StatusCodes.OK).json({
            success: true,
            data: subscriptions
        })
    } catch (error) {
        next(error);
    }
}

export const getSubscription = async(req, res, next) =>{
    try {
        const {id} = req.params
        const subscription = await Subscription.findById(id);
        if(!subscription){
             return res.status(StatusCodes.NOT_FOUND).json({
               success: false,
               message: "Subscription not found",
             });
        }
        res.status(StatusCodes.OK).json({
            success: true,
            data: subscription
        })
    } catch (error) {
        next(error);
    }
}

export const updateSubscription = async(req, res, next) => {
    try {
         const { id } = req.params;
         const subscription = await Subscription.findById(id);
         if (!subscription) {
            return res.status(StatusCodes.NOT_FOUND).json({
              success: false,
              message: "Subscription not found",
            });
         }
         const updatedSubscription = await Subscription.findByIdAndUpdate(id, req.body, {
            new: true, runValidators: true
         })
         res.status(StatusCodes.OK).json({
            success: true,
            data: updatedSubscription
         })
    } catch (error) {
        next(error)
    }
}

export const cancelSubscription = async(req, res, next) =>{
    try {
        const { id } = req.params;
        const subscription = await Subscription.findById(id);

        if (!subscription) {
          return res.status(StatusCodes.NOT_FOUND).json({
            success: false,
            message: "Subscription not found",
          });
        }
        subscription.status = "cancelled";
        await subscription.save();

        res.status(StatusCodes.OK).json({
          success: true,
          message: "Subscription cancelled successfully",
          data: subscription,
        }); 
    } catch (error) {
        next(error)
    }
}

export const deleteSubscription = async(req, res, next) => {
    try {
        const {id} = req.params;
        const subscription = await Subscription.findById(id);

        if(!subscription){
             return res.status(StatusCodes.NOT_FOUND).json({
               success: false,
               message: "Subscription not found",
             });
        }
        await Subscription.findByIdAndDelete(id);

        res.status(StatusCodes.OK).json({
          success: true,
          message: "Subscription deleted successfully",
        });

    } catch (error) {
        next(error)
    }
}

export const getUpcomingRenewals = async (req, res, next) => {
  try {
    const days = parseInt(req.query.days) || 7;
    const today = new Date();
    const future = new Date();
    future.setDate(today.getDate() + days);

    const subscriptions = await Subscription.find({
      user: req.user.id, 
      renewalDate: { $gte: today, $lte: future },
      status: "active",
    });

    res.status(StatusCodes.OK).json({
      success: true,
      count: subscriptions.length,
      data: subscriptions,
    });
  } catch (error) {
    next(error);
  }
};
