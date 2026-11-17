import { Entity ,Column, JoinColumn, ManyToOne } from 'typeorm'
import { BaseAttributes } from '../../services'
import { User } from './user'
import { Services } from './services'
import { status } from '../../utils/models'


@Entity('servicesAppointments')
export class ServiceAppointment extends BaseAttributes {
  @ManyToOne(() => User, { eager: true, nullable: false })
  @JoinColumn({ name: 'userId' })
  user!: User

  @ManyToOne(() => Services, { eager: true, nullable: true })
  @JoinColumn({ name: 'serviceId' })
  service!: Services | null

  @Column({ type: 'text', nullable: false })
  description!: string

  @Column({ type: 'varchar', length: 255, nullable: false })
  address!: string

  @Column({ type: 'timestamp with time zone', nullable: false })
  requestedDate!: Date

  @Column({ type: 'enum', enum: status, default: status.PENDING })
  status!: status

  @Column({ type: 'text', nullable: true })
  adminNotes!: string | null
}
