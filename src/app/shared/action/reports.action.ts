import { Params } from '../interface/core.interface';

export class GetReportsTypesAction {
  static readonly type = '[Reports Type] Get';
}

export class GetReportsFieldsAction {
  static readonly type = '[Reports Fields] Get';
  constructor(public field: string) {}
}

export class GetReportAction {
  static readonly type = '[Reports] Get';
  constructor(
    public report: string,
    public payload?: Params,
  ) {}
}

export class GetProductReportsAction {
  static readonly type = '[Reports Product] Get';
  constructor(
    public type: string,
    public payload?: Params,
  ) {}
}
