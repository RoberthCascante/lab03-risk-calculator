import { Entity, PrimaryKey, Property, Index } from '@mikro-orm/core';

@Entity({ tableName: 'risks' })
export class Risk {
  @PrimaryKey()
  id!: number;

  @Property()
  @Index()
  name!: string;

  @Property({ type: 'text', nullable: true })
  description?: string;

  @Property()
  calculationMethod!: 'qualitative' | 'quantitative';

  @Property({ type: 'json' })
  calculationData!: Record<string, any>;

  @Property({ type: 'json' })
  results!: {
    inherentRisk: number;
    residualRisk: number;
    riskRating: string;
    riskLevel: 'Bajo' | 'Medio' | 'Alto' | 'Crítico';
    recommendations: string[];
  };

  @Property()
  createdAt: Date = new Date();

  @Property({ onUpdate: () => new Date() })
  updatedAt: Date = new Date();
}
