import {Column,PrimaryGeneratedColumn,Entity, ManyToOne} from 'typeorm';
import { User } from '../../users/entities/user.entity';
@Entity()
export class Tickets{
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    title: string;

    @Column('text')
    description: string;

    @Column({
        type:'enum',
        enum: ['Open','In_Progress','Resolved','Closed'],
        default:'Open'
    })
    status: string

    @Column({
        type:'enum',
        enum: ['Low','Medium','High'],
        default:'Medium'
    })
    priority: string

    @ManyToOne(() => User)
    createdBy: User;

    @ManyToOne(() => User , {nullable : true})
    assignedTo: User;
}