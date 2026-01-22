package com.mysmart.biz_service.controller;

import org.springframework.web.bind.annotation.*;
import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/auth") // 所有接口以 /auth 开头
public class AuthController {

  // 定义一个登录接口: POST /auth/login
  @PostMapping("/login")
  public Map<String, Object> login(@RequestBody Map<String, String> payload) {
    String username = payload.get("username");
    String password = payload.get("password");

    Map<String, Object> result = new HashMap<>();

    // 这里先做个假验证，以后接数据库
    if ("admin".equals(username) && "123456".equals(password)) {
      result.put("success", true);
      result.put("message", "Java: 登录成功！");
      result.put("token", "fake-jwt-token-xyz-888"); // 假 Token
      result.put("role", "admin");
    } else {
      result.put("success", false);
      result.put("message", "Java: 账号或密码错误");
    }

    return result;
  }

  // 定义一个健康检查接口: GET /auth/hello
  @GetMapping("/hello")
  public String hello() {
    return "Java Servicesss is Runnin11111111g   123!";
  }
}