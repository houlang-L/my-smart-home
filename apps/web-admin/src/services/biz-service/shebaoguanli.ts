// @ts-ignore
/* eslint-disable */
import { request } from "@umijs/max";

/** 新增设备 POST /device/add */
export async function add(body: API.Add, options?: { [key: string]: any }) {
  return request<API.ResultBoolean>("/device/add", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 查询设备 POST /device/list */
export async function list(body: API.Query, options?: { [key: string]: any }) {
  return request<API.ResultIPageDeviceVO>("/device/list", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 编辑设备 POST /device/update */
export async function update(
  body: API.Update,
  options?: { [key: string]: any }
) {
  return request<API.ResultBoolean>("/device/update", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}
