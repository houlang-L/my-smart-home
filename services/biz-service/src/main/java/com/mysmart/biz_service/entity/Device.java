package com.mysmart.biz_service.entity;

import com.baomidou.mybatisplus.annotation.IdType;
import com.baomidou.mybatisplus.annotation.TableId;
import com.baomidou.mybatisplus.annotation.TableName;
import lombok.Data;

import java.time.LocalDateTime;

/**
 * 设备实体类 (对应数据库里的 device 表)
 */
@Data
@TableName("device") // 告诉 MyBatis-Plus 这个类对应哪个表
public class Device {

    @TableId(type = IdType.AUTO) // 主键自增
    private Long id;

    private String name;   // 设备名称
    private String type;   // 设备类型 (Light, Switch)
    private Integer status; // 0-关 1-开

    // 下面这两个可以先不加，为了简单演示
    // private LocalDateTime createTime;
    // private LocalDateTime updateTime;
}