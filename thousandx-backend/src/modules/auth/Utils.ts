import { JwtVerifyOptions } from '@nestjs/jwt';
import { SignOptions } from 'jsonwebtoken';
import { ConfigService } from '@nestjs/config';

export const getJwtRefreshOptions = (expiresIn?: string) => {
  const signOptions: SignOptions = {
    issuer: `Big Value Box`,
    subject: 'refresh',
    expiresIn: expiresIn || '30d',
    //algorithm: 'RS256',
  };
  return signOptions;
};

export const getRefreshTokenVerifyOptions = (config: ConfigService) => {
  const signOptions: JwtVerifyOptions = {
    issuer: `Big Value Box`,
    subject: 'refresh',
    algorithms: ['RS256'],
    publicKey: config.get('auth.jwt.publicKey'),
  };
  return signOptions;
};

export const getJwtOptions = () => {
  const signOptions: SignOptions = {
    issuer: `Big Value Box`,
    subject: 'user',
    expiresIn: '5m',
    //algorithm: 'RS256',
  };
  return signOptions;
};

export const generateOtp = () => {
  const dt = `${Date.now()}`;
  return dt.substring(dt.length - 6);
};
