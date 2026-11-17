import { Entity, Column, ManyToOne, JoinColumn } from 'typeorm'
import { BaseAttributes } from '../../services'
import { PricingType, status } from '../../utils/models'
import { User } from './user'
import { ServiceCategory } from '../../utils/models'


@Entity('services')
export class Services extends BaseAttributes {
    @Column({ type: 'varchar', length: 120, nullable: false })
    name!: string

    @Column({ type: 'varchar', length: 140, unique: true, nullable: false })
    slug!: string

    @Column({ type: 'text', nullable: false })
    description!: string

    @Column({ type: 'enum', enum: ServiceCategory, nullable: false })
    category!: ServiceCategory

    @Column({ type: 'varchar', nullable: true })
    imageUrl?: string

    @Column({ type: 'varchar', nullable: true })
    icon?: string

    @Column({ type: 'enum', enum: PricingType, nullable: false,})
    pricingType!: PricingType

    @Column({ type: 'decimal', precision: 12, scale: 2, nullable: true,})
    price!: string | null

    @Column({ type: 'varchar', length: 3, nullable: false, default: 'COP' })
    currency!: string

    @ManyToOne(() => User, (user) => user.id, { eager: true })
    @JoinColumn({ name: 'createdById' })
    createdBy!: User

    @ManyToOne(() => User, (user) => user.id, { eager: true })
    @JoinColumn({ name: 'updatedById' })
    updatedBy!: User

    @Column({
        type: 'enum',
        enum: status,
        default: status.ACTIVE,
    })
    status!: status
}