import {Column,PrimaryGeneratedColumn,Entity, ManyToOne} from 'typeorm';
import {Roles} from '../../roles/entities/roles.entity'

@Entity()
export class User {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    name: string;

    @Column({unique: true})
    email: string;

    @Column()
    password: string;

    @ManyToOne(() => Roles)
    role: Roles;
}
