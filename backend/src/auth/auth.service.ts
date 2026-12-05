import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import * as bcrypt from 'bcryptjs';
import { Repository } from 'typeorm';
import { LoginDto, RegisterDto } from './dto';
import { User } from './user.entity';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User) private readonly users: Repository<User>,
    private readonly jwt: JwtService,
    private readonly config: ConfigService,
  ) {}

  private publicUser(u: User) {
    return { id: u.id, name: u.name, email: u.email, role: u.role, diagnosticDone: u.diagnosticDone };
  }

  private async session(u: User) {
    const token = await this.jwt.signAsync({ sub: u.id, role: u.role });
    return { token, user: this.publicUser(u) };
  }

  async register(dto: RegisterDto) {
    const email = dto.email.trim().toLowerCase();
    if (await this.users.findOne({ where: { email } })) {
      throw new ConflictException('An account with this email already exists');
    }
    const invite = this.config.get<string>('TEACHER_INVITE_CODE');
    const role = invite && dto.inviteCode === invite ? 'teacher' : 'learner';
    const user = await this.users.save(
      this.users.create({ name: dto.name.trim(), email, role, passwordHash: await bcrypt.hash(dto.password, 10) }),
    );
    return this.session(user);
  }

  async login(dto: LoginDto) {
    const user = await this.users.findOne({ where: { email: dto.email.trim().toLowerCase() } });
    if (!user || !(await bcrypt.compare(dto.password, user.passwordHash))) {
      throw new UnauthorizedException('Wrong email or password');
    }
    return this.session(user);
  }

  async me(id: string) {
    const user = await this.users.findOne({ where: { id } });
    if (!user) throw new UnauthorizedException();
    return this.publicUser(user);
  }
}
