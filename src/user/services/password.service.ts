import { Injectable, InternalServerErrorException } from '@nestjs/common';
import * as crypto from 'crypto';
import { ERR } from 'src/common/constants';
import { IPasswordHash } from 'src/common/interfaces';

@Injectable()
export class PasswordService {

  public getHash(pass: string, passSalt?: string): Promise<IPasswordHash> {
    return new Promise((resolve, reject) => {
      const salt = passSalt || crypto.randomBytes(16).toString('hex');
      crypto.pbkdf2(
        pass,
        Buffer.from(salt),
        310000,
        32,
        'sha512',
        (_err, hash: Buffer) => {
          if (_err) {
            reject(new InternalServerErrorException(ERR.SERVER_ERROR));
          }
          resolve({ passHash: hash.toString('hex'), passSalt: salt });
        }
      );
    });
  }

}