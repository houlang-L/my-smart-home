package com.mysmart.biz_service.service;

import com.baomidou.mybatisplus.extension.service.IService;
import com.mysmart.biz_service.dto.device.DeviceDTO; // 记得导包
import com.mysmart.biz_service.entity.Device;
import com.mysmart.biz_service.vo.device.DeviceVO; // 记得导包
import com.baomidou.mybatisplus.core.metadata.IPage; // 导包
import java.util.List;

// 继承 IService 是为了拥有基础 CRUD 能力
public interface IDeviceService extends IService<Device> {

    /**
     * 自定义新增方法
     * 接收前端传来的 DTO (点菜小票)，而不是数据库实体
     */
    Boolean add(DeviceDTO.Add request);

    /**
     * 自定义修改方法
     * ⚠️ 注意：这里名字叫 updateDevice，是为了和 MP 自带的 update 方法区分开
     */
    Boolean updateDevice(DeviceDTO.Update request);

    /**
     * 自定义查询列表方法
     * 返回给前端的是 VO (摆好盘的菜)，而不是原始 Entity
     */
    IPage<DeviceVO> queryPage(DeviceDTO.Query request);
}