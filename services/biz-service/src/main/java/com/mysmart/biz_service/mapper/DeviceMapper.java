package com.mysmart.biz_service.mapper;

import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import com.mysmart.biz_service.entity.Device;
import org.apache.ibatis.annotations.Mapper;

/**
 * 设备 Mapper 接口
 * 继承 BaseMapper<Device> 后，自动拥有了 CRUD 能力
 * 不需要写 XML，不需要写 SQL
 */
@Mapper
public interface DeviceMapper extends BaseMapper<Device> {
    // 空的！
    // 但是它已经拥有了 insert, deleteById, selectById, selectList 等所有方法
}