import { IPaginateModel } from './core.interface';

export interface IZoneModel extends IPaginateModel {
  data: IZone[];
}

export interface IZone {
  id: number;
  name: string;
  status: number;
  locations: ICoordinates[];
  place_points: number[];
  created_by_id: number;
  created_at?: string;
  updated_at?: string;
  deleted_at?: string;
}

export interface ICoordinates {
  lat: number;
  lng: number;
}
