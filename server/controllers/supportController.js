import SupportTicket from '../models/SupportTicket.js';
import { generateTicketCode } from '../utils/slugUtils.js';

export const createTicket = async (req, res) => {
    try {
        const { subject, message, category = 'other', priority = 'medium', bookingId = null } = req.body;
        if (!subject || !message) {
            return res.status(400).json({ success: false, message: 'Subject and message are required' });
        }
        const ticket = await SupportTicket.create({
            ticketCode: generateTicketCode(),
            user: req.user._id,
            booking: bookingId,
            subject,
            category,
            priority,
            messages: [{ sender: 'user', text: message }],
        });
        res.status(201).json({ success: true, ticket });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

export const getMyTickets = async (req, res) => {
    try {
        const tickets = await SupportTicket.find({ user: req.user._id }).sort({ createdAt: -1 });
        res.json({ success: true, count: tickets.length, tickets });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

export const getAllTickets = async (req, res) => {
    try {
        const filter = req.query.status ? { status: req.query.status } : {};
        const tickets = await SupportTicket.find(filter).populate('user', 'name email').sort({ createdAt: -1 });
        res.json({ success: true, count: tickets.length, tickets });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

export const replyToTicket = async (req, res) => {
    try {
        const { text, status } = req.body;
        if (!text) return res.status(400).json({ success: false, message: 'Reply text is required' });
        const ticket = await SupportTicket.findById(req.params.id);
        if (!ticket) return res.status(404).json({ success: false, message: 'Ticket not found' });
        const isAdmin = req.user.role === 'admin' || req.user.role === 'owner';
        ticket.messages.push({ sender: isAdmin ? 'admin' : 'user', text });
        if (status && isAdmin) ticket.status = status;
        await ticket.save();
        res.json({ success: true, ticket });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};
