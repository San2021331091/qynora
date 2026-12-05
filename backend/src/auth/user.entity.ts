import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn } from 'typeorm';

export type Role = 'learner' | 'teacher';

@Entity()
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar' })
  name: string;

  @Column({ type: 'varchar', unique: true })
  email: string;

  @Column({ type: 'varchar' })
  passwordHash: string;

  @Column({ type: 'varchar', default: 'learner' })
  role: Role;

  @Column({ type: 'boolean', default: false })
  diagnosticDone: boolean;

  @CreateDateColumn()
  createdAt: Date;
}
