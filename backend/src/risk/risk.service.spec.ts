import { Test, TestingModule } from '@nestjs/testing';
import { EntityManager } from '@mikro-orm/core';
import { RiskService } from './risk.service';
import { Risk } from './entities/risk.entity';
import { CreateRiskDto } from './models/create-risk.dto';
import { NotFoundException } from '@nestjs/common';

describe('RiskService', () => {
  let service: RiskService;
  let entityManager: EntityManager;

  const mockEntityManager = {
    find: jest.fn(),
    findOne: jest.fn(),
    persistAndFlush: jest.fn(),
    removeAndFlush: jest.fn(),
    flush: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        RiskService,
        {
          provide: EntityManager,
          useValue: mockEntityManager,
        },
      ],
    }).compile();

    service = module.get<RiskService>(RiskService);
    entityManager = module.get<EntityManager>(EntityManager);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('create', () => {
    it('should create a qualitative risk', async () => {
      const createRiskDto: CreateRiskDto = {
        name: 'Test Risk',
        description: 'Test Description',
        calculationMethod: 'qualitative',
        calculationData: {
          likelihood: 3,
          impact: 4,
          controlEffectiveness: 0.2,
        },
      };

      const mockRisk = new Risk();
      mockRisk.id = 1;
      mockRisk.name = createRiskDto.name;
      mockRisk.description = createRiskDto.description;
      mockRisk.calculationMethod = createRiskDto.calculationMethod;
      mockRisk.calculationData = createRiskDto.calculationData;
      mockRisk.results = {
        inherentRisk: 12,
        residualRisk: 10,
        riskRating: '12/25',
        riskLevel: 'Alto',
        recommendations: ['Implementar controles de mitigación', 'Monitoreo continuo'],
      };
      mockRisk.createdAt = new Date();
      mockRisk.updatedAt = new Date();

      mockEntityManager.persistAndFlush.mockResolvedValue(undefined);

      const result = await service.create(createRiskDto);

      expect(mockEntityManager.persistAndFlush).toHaveBeenCalled();
      expect(result.name).toBe(createRiskDto.name);
      expect(result.calculationMethod).toBe('qualitative');
      expect(result.results.inherentRisk).toBe(12);
      expect(result.results.riskLevel).toBe('Alto');
    });

    it('should create a quantitative risk', async () => {
      const createRiskDto: CreateRiskDto = {
        name: 'Test Quantitative Risk',
        calculationMethod: 'quantitative',
        calculationData: {
          assetValue: 100000,
          exposureFactor: 0.3,
          aro: 2,
          controlEffectiveness: 0.5,
          detectionResponse: 0.7,
        },
      };

      const mockRisk = new Risk();
      mockRisk.id = 1;
      mockRisk.name = createRiskDto.name;
      mockRisk.calculationMethod = createRiskDto.calculationMethod;
      mockRisk.calculationData = createRiskDto.calculationData;
      mockRisk.results = {
        inherentRisk: 60000,
        residualRisk: 15000,
        riskRating: '$60,000',
        riskLevel: 'Alto',
        recommendations: ['Implementar controles de mitigación', 'Monitoreo continuo'],
      };
      mockRisk.createdAt = new Date();
      mockRisk.updatedAt = new Date();

      mockEntityManager.persistAndFlush.mockResolvedValue(undefined);

      const result = await service.create(createRiskDto);

      expect(mockEntityManager.persistAndFlush).toHaveBeenCalled();
      expect(result.calculationMethod).toBe('quantitative');
      expect(result.results.inherentRisk).toBe(60000);
    });
  });

  describe('findAll', () => {
    it('should return all risks', async () => {
      const mockRisks = [
        {
          id: 1,
          name: 'Risk 1',
          calculationMethod: 'qualitative',
          calculationData: {},
          results: {
            inherentRisk: 8,
            residualRisk: 6,
            riskRating: '8/25',
            riskLevel: 'Medio',
            recommendations: [],
          },
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ];

      mockEntityManager.find.mockResolvedValue(mockRisks);

      const result = await service.findAll();

      expect(mockEntityManager.find).toHaveBeenCalledWith(Risk, {}, { orderBy: { createdAt: 'DESC' } });
      expect(result).toHaveLength(1);
      expect(result[0].id).toBe(1);
    });
  });

  describe('findOne', () => {
    it('should return a risk by id', async () => {
      const mockRisk = {
        id: 1,
        name: 'Test Risk',
        calculationMethod: 'qualitative',
        calculationData: {},
        results: {
          inherentRisk: 8,
          residualRisk: 6,
          riskRating: '8/25',
          riskLevel: 'Medio',
          recommendations: [],
        },
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      mockEntityManager.findOne.mockResolvedValue(mockRisk);

      const result = await service.findOne(1);

      expect(mockEntityManager.findOne).toHaveBeenCalledWith(Risk, { id: 1 });
      expect(result.id).toBe(1);
    });

    it('should throw NotFoundException when risk not found', async () => {
      mockEntityManager.findOne.mockResolvedValue(null);

      await expect(service.findOne(999)).rejects.toThrow(NotFoundException);
    });
  });

  describe('remove', () => {
    it('should remove a risk', async () => {
      const mockRisk = {
        id: 1,
        name: 'Test Risk',
      };

      mockEntityManager.findOne.mockResolvedValue(mockRisk);
      mockEntityManager.removeAndFlush.mockResolvedValue(undefined);

      await service.remove(1);

      expect(mockEntityManager.findOne).toHaveBeenCalledWith(Risk, { id: 1 });
      expect(mockEntityManager.removeAndFlush).toHaveBeenCalledWith(mockRisk);
    });

    it('should throw NotFoundException when risk not found', async () => {
      mockEntityManager.findOne.mockResolvedValue(null);

      await expect(service.remove(999)).rejects.toThrow(NotFoundException);
    });
  });
});
