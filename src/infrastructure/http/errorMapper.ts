export interface ErrorProblemDetails {
  type: string;
  title: string;
  status: number;
  detail: string;
  killerSlug?: string;
  instance?: string;
}

import { DomainError, KillerNotFoundError, InvalidLocaleError } from '../../domain/errors/DomainError';
import { Request } from 'express';

export const mapErrorToProblemDetails = (error: Error, req: Request): ErrorProblemDetails => {
  if (error instanceof KillerNotFoundError) {
    return {
      type: 'https://thefog.example.com/errors/killer-not-found',
      title: 'Killer Not Found',
      status: 404,
      detail: error.message,
      killerSlug: error.message.split('"')[1] || undefined,
      instance: req.originalUrl
    };
  }

  if (error instanceof InvalidLocaleError) {
    return {
      type: 'https://thefog.example.com/errors/invalid-locale',
      title: 'Invalid Locale',
      status: 400,
      detail: error.message,
      instance: req.originalUrl
    };
  }

  if (error instanceof DomainError) {
    return {
      type: 'https://thefog.example.com/errors/domain-error',
      title: 'Domain Error',
      status: 400,
      detail: error.message,
      instance: req.originalUrl
    };
  }

  return {
    type: 'https://thefog.example.com/errors/internal-server-error',
    title: 'Internal Server Error',
    status: 500,
    detail: 'An unexpected error occurred.',
    instance: req.originalUrl
  };
};
