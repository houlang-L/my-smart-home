package com.mysmart.biz_service.service.impl;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.baomidou.mybatisplus.core.metadata.IPage;
import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.mysmart.biz_service.dto.device.DeviceDTO;
import com.mysmart.biz_service.entity.Device;
import com.mysmart.biz_service.mapper.DeviceMapper;
import com.mysmart.biz_service.service.IDeviceService;
import com.mysmart.biz_service.vo.device.DeviceVO;
import org.springframework.beans.BeanUtils;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;

import java.util.UUID;

/**
 * 这里的 @Service 注解不能少，它是告诉 Spring 这是个大厨
 * extends ServiceImpl: 继承通用 CRUD 能力
 * implements IDeviceService:以此证明自己实现了菜单上的功能
 */
@Service
public class DeviceServiceImpl extends ServiceImpl<DeviceMapper, Device> implements IDeviceService {

    // ---------------------------------------------------------
    // 1. 自定义新增逻辑
    // ---------------------------------------------------------
    @Override
    public Boolean add(DeviceDTO.Add request) {
        // 1. 准备原材料 (Entity)
        Device device = new Device();

        // 2. 抄写订单 (DTO -> Entity)
        BeanUtils.copyProperties(request, device);

        // 3. 补充默认值
        // 如果没有 ID，生成一个随机 UUID (如果你的数据库是自增ID，这行可以删掉)
        // device.setId(UUID.randomUUID().toString());

        if (device.getStatus() == null) {
            device.setStatus(0); // 默认关闭
        }

        // 4. 存库 (调用父类方法)
        return this.save(device);
    }

    // ---------------------------------------------------------
    // 2. 自定义修改逻辑 (注意名字叫 updateDevice)
    // ---------------------------------------------------------
    @Override
    public Boolean updateDevice(DeviceDTO.Update request) {
        // 1. 准备原材料
        Device device = new Device();

        // 2. 抄写订单 (必须包含 ID)
        BeanUtils.copyProperties(request, device);

        // 3. 更新数据库 (根据 ID 更新)
        return this.updateById(device);
    }

    // ---------------------------------------------------------
    // 3. 自定义分页查询逻辑
    // ---------------------------------------------------------
    @Override
    public IPage<DeviceVO> queryPage(DeviceDTO.Query request) {
        // 1. 准备分页参数 (第几页, 每页几条)
        Page<Device> pageParams = new Page<>(request.getPage(), request.getSize());

        // 2. 准备查询条件
        LambdaQueryWrapper<Device> wrapper = new LambdaQueryWrapper<>();
        // 如果传了 keyword，就拼 SQL: WHERE name LIKE %keyword%
        if (StringUtils.hasText(request.getKeyword())) {
            wrapper.like(Device::getName, request.getKeyword());
        }
        // 按 ID 倒序排列 (新的在前)
        // wrapper.orderByDesc(Device::getId);

        // 3. 查库 (MyBatis-Plus 自动处理分页)
        Page<Device> result = this.page(pageParams, wrapper);

        // 4. 转换结果 (Entity -> VO)
        return result.convert(device -> {
            DeviceVO vo = new DeviceVO();
            BeanUtils.copyProperties(device, vo);
            // 字典翻译 (把 0/1 翻译成中文)
            vo.setStatusText(device.getStatus() != null && device.getStatus() == 1 ? "开启" : "关闭");
            return vo;
        });
    }
}