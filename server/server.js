import express from "express";
import http from "http";
import "dotenv/config";
import cors from "cors";
import connectDB from "./configs/db.js";
import { initSocket } from "./configs/socket.js";
import userRouter from "./routes/userRoutes.js";
import ownerRouter from "./routes/ownerRoutes.js";
import bookingRouter from "./routes/bookingRoutes.js";
import aiRouter from "./routes/aiRoutes.js";
import paymentRouter from "./routes/paymentRoutes.js";
import reviewRouter from "./routes/reviewRoutes.js";
import couponRouter from "./routes/couponRoutes.js";
import wishlistRouter from "./routes/wishlistRoutes.js";
import notificationRouter from "./routes/notificationRoutes.js";
import maintenanceRouter from "./routes/maintenanceRoutes.js";
import supportRouter from "./routes/supportRoutes.js";
import inspectionRouter from "./routes/inspectionRoutes.js";
import damageRouter from "./routes/damageRoutes.js";
import referralRouter from "./routes/referralRoutes.js";
import hubRouter from "./routes/hubRoutes.js";
import faqRouter from "./routes/faqRoutes.js";
import documentRouter from "./routes/documentRoutes.js";
import loyaltyRouter from "./routes/loyaltyRoutes.js";
import newsletterRouter from "./routes/newsletterRoutes.js";
import auditRouter from "./routes/auditRoutes.js";
import analyticsRouter from "./routes/analyticsRoutes.js";
import pricingRouter from "./routes/pricingRoutes.js";
import discoveryRouter from "./routes/discoveryRoutes.js";
import invoiceRouter from "./routes/invoiceRoutes.js";
import exportRouter from "./routes/exportRoutes.js";
import systemRouter from "./routes/systemRoutes.js";
import { requestId } from "./middleware/requestId.js";
import { securityHeaders } from "./middleware/securityHeaders.js";
import { errorHandler, notFoundHandler } from "./middleware/errorHandler.js";

// Initialize Express App
const app = express();
const server = http.createServer(app);

// Initialize Socket.IO
initSocket(server);

// Connect Database
await connectDB();

// Middleware
app.use(requestId);
app.use(securityHeaders);
app.use(cors());
app.use(express.json());

// Routes
app.get('/', (req, res) => res.json({ success: true, message: "Car Rental Real-Time API is running smoothly!" }));
app.use('/api/user', userRouter);
app.use('/api/owner', ownerRouter);
app.use('/api/bookings', bookingRouter);
app.use('/api/ai', aiRouter);
app.use('/api/payment', paymentRouter);
app.use('/api/reviews', reviewRouter);
app.use('/api/coupons', couponRouter);
app.use('/api/wishlist', wishlistRouter);
app.use('/api/notifications', notificationRouter);
app.use('/api/maintenance', maintenanceRouter);
app.use('/api/support', supportRouter);
app.use('/api/inspections', inspectionRouter);
app.use('/api/damage', damageRouter);
app.use('/api/referrals', referralRouter);
app.use('/api/hubs', hubRouter);
app.use('/api/faqs', faqRouter);
app.use('/api/documents', documentRouter);
app.use('/api/loyalty', loyaltyRouter);
app.use('/api/newsletter', newsletterRouter);
app.use('/api/audit', auditRouter);
app.use('/api/analytics', analyticsRouter);
app.use('/api/pricing', pricingRouter);
app.use('/api/discovery', discoveryRouter);
app.use('/api/invoices', invoiceRouter);
app.use('/api/export', exportRouter);
app.use('/api/system', systemRouter);

app.use(notFoundHandler);
app.use(errorHandler);

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => console.log(`🚀 Car Rental Server running on port ${PORT} with Real-Time Socket.IO`));
