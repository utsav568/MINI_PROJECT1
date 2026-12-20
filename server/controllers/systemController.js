import mongoose from 'mongoose';
import os from 'os';

export const getHealth = (req, res) => {
    const dbState = mongoose.connection.readyState;
    const stateLabel = ['disconnected', 'connected', 'connecting', 'disconnecting'][dbState] || 'unknown';
    res.json({
        success: true,
        status: dbState === 1 ? 'healthy' : 'degraded',
        uptimeSec: Math.round(process.uptime()),
        database: stateLabel,
        timestamp: new Date().toISOString(),
    });
};

export const getSystemInfo = (req, res) => {
    const mem = process.memoryUsage();
    res.json({
        success: true,
        service: 'SmartDrive AI API',
        nodeVersion: process.version,
        platform: os.platform(),
        memoryRssMb: Number((mem.rss / (1024 * 1024)).toFixed(1)),
        heapUsedMb: Number((mem.heapUsed / (1024 * 1024)).toFixed(1)),
        timestamp: new Date().toISOString(),
    });
};
