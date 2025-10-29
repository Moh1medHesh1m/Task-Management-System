import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { ConfigService } from '@nestjs/config';
import { Inject, Injectable, UnauthorizedException } from '@nestjs/common';
import { AuthService } from '../auth.service';
import { Logger } from 'winston';
import { WINSTON_MODULE_PROVIDER } from 'nest-winston';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(
    private configService: ConfigService,
    private authService: AuthService,
    @Inject(WINSTON_MODULE_PROVIDER) private readonly logger: Logger,
  ) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: configService.get<string>('jwt.secret'),
    });
  }

  async validate(payload) {
    const userId = payload.sub;
    this.logger.debug(`Validating JWT for user ID: ${userId}`);

    const user = await this.authService.validateUser(userId);
    if (!user) {
      this.logger.error(
        `User ${userId} not found, throwing UnauthorizedException`,
      );
      throw new UnauthorizedException();
    }

    this.logger.info(`User ${userId} authenticated successfully`);
    return user;
  }
}
