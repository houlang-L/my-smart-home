package com.mysmart.biz_service.dto.device;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Data;

/**
 * 设备模块相关的入参 (Request) 聚合类
 * 好处：所有相关 DTO 都在一个文件，不用切来切去
 */
public class DeviceDTO {

    /**
     * 场景 1：新增设备
     * 特点：不需要传 ID，不需要传 Status (默认关)
     */
    @Schema(description = "新增设备参数")
    @Data
    public static class Add {
        private String name;
        private String type;
    }

    /**
     * 场景 2：修改设备
     * 特点：必须传 ID，其他都可以改
     */
    @Schema(description = "编辑设备参数")
    @Data
    public static class Update {
        private String id; // 必填
        private String name;
        private String type;
        private Integer status;
    }

    /**
     * 场景 3：查询/搜索设备
     * 特点：字段和数据库完全不一样，是范围或关键词
     */
    @Schema(description = "查询设备参数")
    @Data
    public static class Query {
        private String keyword; // 搜索关键词
        private Integer page = 1; // 默认第1页
        private Integer size = 10; // 默认查10条
    }
}