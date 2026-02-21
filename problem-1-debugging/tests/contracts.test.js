const { formatCurrency, calculateTotalSpend, prorateCost } = require('../src/utils/money');
const { ContractStatus, BillingFrequency, ContractEvents } = require('../src/models/contract');

describe('Contract Model', () => {
  test('ContractStatus has all expected values', () => {
    expect(ContractStatus.ACTIVE).toBe('ACTIVE');
    expect(ContractStatus.EXPIRED).toBe('EXPIRED');
    expect(ContractStatus.CANCELLED).toBe('CANCELLED');
    expect(ContractStatus.UPCOMING_RENEWAL).toBe('UPCOMING_RENEWAL');
    expect(ContractStatus.COMMENCING_SOON).toBe('COMMENCING_SOON');
    expect(ContractStatus.INCOMPLETE).toBe('INCOMPLETE');
  });

  test('BillingFrequency has all expected values', () => {
    expect(BillingFrequency.MONTHLY).toBe('MONTHLY');
    expect(BillingFrequency.QUARTERLY).toBe('QUARTERLY');
    expect(BillingFrequency.ANNUAL).toBe('ANNUAL');
    expect(BillingFrequency.UPFRONT).toBe('UPFRONT');
    expect(BillingFrequency.OTHER).toBe('OTHER');
  });

  test('ContractEvents has audit event types', () => {
    expect(ContractEvents.CONTRACT_CREATED).toBe('CONTRACT_CREATED');
    expect(ContractEvents.CONTRACT_CANCELLED).toBe('CONTRACT_CANCELLED');
    expect(ContractEvents.CONTRACT_RENEWED).toBe('CONTRACT_RENEWED');
  });
});

describe('Money Utils', () => {
  test('formatCurrency formats USD correctly', () => {
    expect(formatCurrency(1000, 'USD')).toBe('$1,000.00');
    expect(formatCurrency(49.99, 'USD')).toBe('$49.99');
  });

  test('formatCurrency formats EUR correctly', () => {
    const result = formatCurrency(1000, 'EUR');
    expect(result).toContain('1,000.00');
  });

  test('calculateTotalSpend sums contract costs', () => {
    const contracts = [
      { totalCost: { amount: 10000, currency: 'USD' } },
      { totalCost: { amount: 25000, currency: 'USD' } },
      { totalCost: { amount: 5000, currency: 'USD' } },
    ];

    const result = calculateTotalSpend(contracts);
    expect(result.amount).toBe(40000);
    expect(result.currency).toBe('USD');
  });

  test('prorateCost calculates partial year cost', () => {
    const start = new Date('2024-01-01');
    const end = new Date('2024-07-01');
    const result = prorateCost(12000, start, end);
    expect(result).toBeGreaterThan(5900);
    expect(result).toBeLessThan(6100);
  });
});

describe('Auth Middleware', () => {
  const { authenticate, requireRole } = require('../src/middleware/auth');
  const jwt = require('jsonwebtoken');

  test('authenticate rejects requests without token', () => {
    const req = { headers: {} };
    const res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
    };
    const next = jest.fn();

    authenticate(req, res, next);

    expect(res.status).toHaveBeenCalledWith(401);
    expect(next).not.toHaveBeenCalled();
  });

  test('authenticate attaches user from valid token', () => {
    const token = jwt.sign(
      { userId: 'user-1', organizationId: 'org-1', roles: ['ADMIN'], email: 'test@test.com' },
      'spendflo-secret-key'
    );

    const req = { headers: { authorization: `Bearer ${token}` } };
    const res = {};
    const next = jest.fn();

    authenticate(req, res, next);

    expect(next).toHaveBeenCalled();
    expect(req.user.id).toBe('user-1');
    expect(req.user.organizationId).toBe('org-1');
  });

  test('requireRole returns a middleware function', () => {
    const middleware = requireRole('ADMIN');
    expect(typeof middleware).toBe('function');
  });
});

describe('Contract Service', () => {
  const contractService = require('../src/services/contractService');

  test('getEvents returns event log', () => {
    const events = contractService.getEvents();
    expect(Array.isArray(events)).toBe(true);
  });
});
