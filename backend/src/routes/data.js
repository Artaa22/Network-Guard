import express from 'express';
import pool from '../config/database.js';
import { asyncHandler } from '../middleware/errorHandler.js';

const router = express.Router();

// POST /api/data - Receive monitoring data from agent
router.post('/', asyncHandler(async (req, res) => {
  const { location_id, is_online, download_speed, upload_speed, ping, timestamp } = req.body;

  // Validation
  if (!location_id || is_online === undefined) {
    return res.status(400).json({
      error: 'Missing required fields: location_id, is_online'
    });
  }

  try {
    const query = `
      INSERT INTO monitoring_data 
      (location_id, is_online, download_speed, upload_speed, ping, timestamp)
      VALUES ($1, $2, $3, $4, $5, $6)
      RETURNING *
    `;
    
    const result = await pool.query(query, [
      location_id,
      is_online,
      download_speed || null,
      upload_speed || null,
      ping || null,
      timestamp || new Date()
    ]);

    res.status(201).json({
      success: true,
      message: 'Data received successfully',
      data: result.rows[0]
    });
  } catch (error) {
    res.status(500).json({
      error: 'Failed to store monitoring data',
      message: error.message
    });
  }
}));

// GET /api/data/:location_id - Get latest monitoring data
router.get('/:location_id', asyncHandler(async (req, res) => {
  const { location_id } = req.params;

  try {
    const query = `
      SELECT * FROM monitoring_data
      WHERE location_id = $1
      ORDER BY timestamp DESC
      LIMIT 100
    `;
    
    const result = await pool.query(query, [location_id]);

    res.json({
      success: true,
      count: result.rows.length,
      data: result.rows
    });
  } catch (error) {
    res.status(500).json({
      error: 'Failed to fetch monitoring data',
      message: error.message
    });
  }
}));

// GET /api/data/:location_id/status - Get current status
router.get('/:location_id/status', asyncHandler(async (req, res) => {
  const { location_id } = req.params;

  try {
    const query = `
      SELECT * FROM monitoring_data
      WHERE location_id = $1
      ORDER BY timestamp DESC
      LIMIT 1
    `;
    
    const result = await pool.query(query, [location_id]);

    if (result.rows.length === 0) {
      return res.status(404).json({
        error: 'No data found for this location'
      });
    }

    res.json({
      success: true,
      status: result.rows[0].is_online ? 'online' : 'offline',
      data: result.rows[0]
    });
  } catch (error) {
    res.status(500).json({
      error: 'Failed to fetch status',
      message: error.message
    });
  }
}));

export default router;
