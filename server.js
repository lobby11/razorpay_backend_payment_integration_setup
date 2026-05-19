import app from "./app.js";
import dotenv from "dotenv"
import Razorpay from "razorpay";

dotenv.config({path:"Backend/config/config.env"})
// dotenv.config();
    
export const instance = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
 
});

const processPayment = async (req,res) =>{
      res.status(200).json({
        success:true,
    })  
}

app.route("/payment/process",).post(processPayment);


instance.orders.all().then(console.log).catch(console.error);

app.listen(process.env.PORT,()=>{
    console.log(`Server is running on port ${process.env.PORT}`);
})
