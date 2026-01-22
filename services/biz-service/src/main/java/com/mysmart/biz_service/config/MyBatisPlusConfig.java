package com.mysmart.biz_service.config; // 📍 注意包名

import com.baomidou.mybatisplus.annotation.DbType;
import com.baomidou.mybatisplus.extension.plugins.MybatisPlusInterceptor;
import com.baomidou.mybatisplus.extension.plugins.inner.PaginationInnerInterceptor;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

/**
 * MyBatis-Plus 的全局配置
 * 作用：开启分页功能、防止全表更新等
 */
@Configuration // 👈 核心注解：告诉 Spring 这是一个配置类，启动时要加载它
public class MyBatisPlusConfig {

    /**
     * 注册拦截器 (Interceptor)
     * 就像在进冷库（数据库）的大门上装了一个“安检机”。
     * 如果发现请求里带着分页参数，这个安检机就会自动改写 SQL，加上 LIMIT 语句。
     */
    @Bean
    public MybatisPlusInterceptor mybatisPlusInterceptor() {
        MybatisPlusInterceptor interceptor = new MybatisPlusInterceptor();

        // 添加分页拦截器
        // DbType.H2: 因为你现在用的是 H2 数据库
        // 如果以后换成 MySQL，记得这里改成 DbType.MYSQL
        interceptor.addInnerInterceptor(new PaginationInnerInterceptor(DbType.H2));

        return interceptor;
    }
}