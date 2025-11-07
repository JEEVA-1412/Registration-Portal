package com.example.register.Repository;

import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;
import com.example.register.Dto.User;

import java.util.List;
import java.util.Map;

@Repository
public interface CountryRepository extends CrudRepository<User, Long> {

    @Query(value = "SELECT country_code, country_name FROM empolyee_management.country_list", nativeQuery = true)
    List<Map<String, Object>> findAllCountries();
}
