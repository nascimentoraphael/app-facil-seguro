import { AuthTokenDTO } from './auth-token-response-dto';

export interface AuthTokenResponse {
  iss: string;
  sub: string;
  iat: number;
  exp: number;
  user: AuthTokenDTO;
}
