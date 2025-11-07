//package com.example.register.Service;
//
//import org.springframework.jdbc.core.JdbcTemplate;
//import org.springframework.stereotype.Service;
//
//import java.util.List;
//import java.util.Map;
//
//@Service
//public class StateService {
//
//    private final JdbcTemplate jdbcTemplate;
//
//    public StateService(JdbcTemplate jdbcTemplate) {
//        this.jdbcTemplate = jdbcTemplate;
//    }
//
//    public List<Map<String, Object>> getStatesByCountryCode(String countryCode) {
//        String sql = "SELECT state_code, state_name FROM empolyee_management.state_list " +
//                     "WHERE country_code = ?";
//        List<Map<String, Object>> states = jdbcTemplate.queryForList(sql, countryCode);
//        System.out.println("States from DB for country code " + countryCode + ": " + states);
//        return states;
//    }
//}
