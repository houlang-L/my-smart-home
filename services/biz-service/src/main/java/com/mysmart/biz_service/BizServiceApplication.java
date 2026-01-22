package com.mysmart.biz_service;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.mybatis.spring.annotation.MapperScan; // 记得导包

@SpringBootApplication
@MapperScan("com.mysmart.biz_service.mapper") // 【加上这一行】告诉系统 Mapper 在哪里
public class BizServiceApplication {

	public static void main(String[] args) {
		SpringApplication.run(BizServiceApplication.class, args);
	}

}
