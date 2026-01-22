declare namespace API {
  type Add = {
    name?: string;
    type?: string;
  };

  type DeviceVO = {
    id?: string;
    name?: string;
    typeName?: string;
    statusText?: string;
  };

  type IPageDeviceVO = {
    size?: number;
    records?: DeviceVO[];
    current?: number;
    total?: number;
    pages?: number;
  };

  type Query = {
    keyword?: string;
    page?: number;
    size?: number;
  };

  type ResultBoolean = {
    code?: number;
    message?: string;
    data?: boolean;
  };

  type ResultIPageDeviceVO = {
    code?: number;
    message?: string;
    data?: IPageDeviceVO;
  };

  type Update = {
    id?: string;
    name?: string;
    type?: string;
    status?: number;
  };
}
