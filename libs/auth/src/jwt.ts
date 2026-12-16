// libs/auth/src/jwt.ts
import { verify, JwtPayload } from 'jsonwebtoken';
import { JwksClient } from 'jwks-rsa';

const client = new JwksClient({ jwksUri: process.env.JWKS_URI! });

export async function validateToken(token: string): Promise<JwtPayload> {
  const decoded = verify(token, (header, cb) => {
    client.getSigningKey(header.kid, (err, key) => {
      cb(err, key?.getPublicKey());
    });
  });
  return decoded as JwtPayload;
}