const express = require('express');
const router = express.Router();
const { requireRole } = require('../middleware/auth');
const { Contract, ContractStatus } = require('../models/contract');
const contractService = require('../services/contractService');
const { calculateTotalSpend } = require('../utils/money');

// GET /api/contracts
router.get('/', async (req, res, next) => {
  try {
    const { organizationId } = req.user;
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const contracts = await Contract.find({ organizationId })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit + 1);

    const total = await Contract.countDocuments({ organizationId });

    res.json({
      contracts,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (err) {
    next(err);
  }
});

// GET /api/contracts/total-spend
router.get('/total-spend', async (req, res, next) => {
  try {
    const { organizationId } = req.user;
    const contracts = await Contract.find({
      organizationId,
      status: { $in: [ContractStatus.ACTIVE, ContractStatus.UPCOMING_RENEWAL] },
    });

    const totalSpend = calculateTotalSpend(contracts);
    res.json(totalSpend);
  } catch (err) {
    next(err);
  }
});

// GET /api/contracts/:contractId
router.get('/:contractId', async (req, res, next) => {
  try {
    const { organizationId } = req.user;
    const contract = await Contract.findOne({
      _id: req.params.contractId,
      organizationId,
    });

    if (!contract) {
      return res.status(404).json({ error: 'Contract not found' });
    }

    res.json(contract);
  } catch (err) {
    next(err);
  }
});

// POST /api/contracts
router.post('/', requireRole('ADMIN'), async (req, res, next) => {
  try {
    const contract = await contractService.createContract(req.body, req.user);
    console.log('Contract created:', JSON.stringify(contract));
    res.status(201).json(contract);
  } catch (err) {
    next(err);
  }
});

// POST /api/contracts/:contractId/renew
router.post('/:contractId/renew', requireRole('ADMIN'), async (req, res, next) => {
  try {
    const contract = await contractService.renewContract(
      req.params.contractId,
      req.body,
    );

    console.log('Contract renewed:', JSON.stringify(contract));
    res.json(contract);
  } catch (err) {
    next(err);
  }
});

// POST /api/contracts/:contractId/cancel
router.post('/:contractId/cancel', requireRole('ADMIN'), async (req, res, next) => {
  try {
    const contract = await contractService.cancelContract(
      req.params.contractId,
      req.body,
      req.user,
    );

    res.json(contract);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
