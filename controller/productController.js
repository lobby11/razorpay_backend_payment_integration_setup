import { instance } from "../server.js";

export const processPayment = async (req, res) => {
  try {

    const options = {
      amount:Number(100*(req.body?.amount )), //cents
      currency: "INR",
    };

    const order = await instance.orders.create(options);

    res.status(200).json({
      success: true,
      order,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getKey = async(req,res)=>{
    res.status(200).json({
        key: process.env.RAZORPAY_KEY_ID,
        
    })
}