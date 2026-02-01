import { PartialType } from '@nestjs/mapped-types';
import { CreateLixiDto } from './create-lixi.dto';

export class UpdateLixiDto extends PartialType(CreateLixiDto) {}
