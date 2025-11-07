//package com.example.register.Service;
//
//import org.springframework.jdbc.core.JdbcTemplate;
//import org.springframework.stereotype.Service;
//
//import java.util.List;
//import java.util.Map;
//
//@Service
//public class CountryService {
//
//	private final JdbcTemplate jdbcTemplate;
//
//	public CountryService(JdbcTemplate jdbcTemplate) {
//		this.jdbcTemplate = jdbcTemplate;
//	}
//
//	public List<Map<String, Object>> getCountries() { 
//		String sql = "SELECT country_code, country_name FROM empolyee_management.country_list";
//		List<Map<String, Object>> countries = jdbcTemplate.queryForList(sql);
//	    System.out.println("Countries from DB: " + countries);
//		return countries;
//	}
//}
