package com.mysmart.biz_service.controller;

import com.baomidou.mybatisplus.core.metadata.IPage;
import com.mysmart.biz_service.common.Result;
import com.mysmart.biz_service.dto.device.DeviceDTO;
import com.mysmart.biz_service.service.IDeviceService; // 只需要这一个Service接口
import com.mysmart.biz_service.vo.device.DeviceVO;
import org.springframework.web.bind.annotation.*;
import jakarta.annotation.Resource;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import java.util.List;
@Tag(name = "设备管理")
@RestController
@RequestMapping("/device")
public class DeviceController {

    @Resource
    private IDeviceService deviceService;

    // 1. 新增接口
    @Operation(summary = "新增设备")
    @PostMapping("/add")
    public Result<Boolean> add(@RequestBody DeviceDTO.Add request) {
        // 这里调用的 add 是你在接口里自定义的
        return Result.success(deviceService.add(request));
    }

    // 2. 修改接口
    @Operation(summary = "编辑设备")
    @PostMapping("/update")
    public Result<Boolean> update(@RequestBody DeviceDTO.Update request) {
        // ⚠️【关键修改】这里要改成 .updateDevice(request)
        // 对应你 ServiceImpl 里写的那个方法名
        return Result.success(deviceService.updateDevice(request));
    }

    // 3. 分页列表接口
    @Operation(summary = "查询设备")
    @PostMapping("/list") // 建议用 POST，因为查询参数多了可能放 Body 里方便，用 GET 也可以
    public Result<IPage<DeviceVO>> list(@RequestBody DeviceDTO.Query request) {
        return Result.success(deviceService.queryPage(request));
    }
}