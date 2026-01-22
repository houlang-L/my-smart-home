package com.mysmart.biz_service.common;

import lombok.Data;

/**
 * 统一响应结构
 * 前端收到永远是这个格式：{ code: 200, message: "成功", data: { ... } }
 */
@Data
public class Result<T> {

    private Integer code; // 状态码
    private String message; // 提示信息
    private T data;       // 数据内容

    private Result() {}

    // 成功（带数据）
    public static <T> Result<T> success(T data) {
        Result<T> result = new Result<>();
        result.setCode(200);
        result.setMessage("操作成功");
        result.setData(data);
        return result;
    }

    // 成功（不带数据）
    public static <T> Result<T> success() {
        return success(null);
    }

    // 失败
    public static <T> Result<T> error(Integer code, String message) {
        Result<T> result = new Result<>();
        result.setCode(code);
        result.setMessage(message);
        return result;
    }
}