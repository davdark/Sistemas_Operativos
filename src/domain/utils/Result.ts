export type Result<T, E = Error> = 
  | { isSuccess: true; isFailure: false; value: T }
  | { isSuccess: false; isFailure: true; error: E };

export const success = <T, E = Error>(value: T): Result<T, E> => ({
  isSuccess: true,
  isFailure: false,
  value
});

export const failure = <T, E = Error>(error: E): Result<T, E> => ({
  isSuccess: false,
  isFailure: true,
  error
});
