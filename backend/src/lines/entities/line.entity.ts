import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity()
class Line {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  roomCode: string;

  @Column()
  tool: 'pen' | 'eraser';

  @Column('float', { array: true })
  points: number[];

  @Column()
  color: string;

  @Column('float')
  width: number;

  @CreateDateColumn()
  createdAt: Date;
}

export default Line;
