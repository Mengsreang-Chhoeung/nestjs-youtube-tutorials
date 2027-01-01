import { SetMetadata } from '@nestjs/common';

export const IS_PUBLIC = 'isPublic';

// A label on a route. It does nothing until a guard reads it.
export const Public = () => SetMetadata(IS_PUBLIC, true);
