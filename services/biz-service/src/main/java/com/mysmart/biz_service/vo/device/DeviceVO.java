package com.mysmart.biz_service.vo.device;

import lombok.Data;

@Data
public class DeviceVO {
    private String id;
    private String name;
    private String typeName;   // 前端直接展示的中文类型
    private String statusText; // 前端直接展示的 "开启/关闭"
    // private String createTime; // 格式化好的时间
}