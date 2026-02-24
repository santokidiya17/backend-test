import {Column,PrimaryGeneratedColumn,Entity} from 'typeorm';

@Entity()
export class Roles{
    @PrimaryGeneratedColumn()
    id: number;

    @Column({
        type:'enum',
        enum: ['Manager','Support','User']
    })
    name: string
}