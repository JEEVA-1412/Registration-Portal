package com.example.register.Repository;

import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;

import com.example.register.Dto.User;

import java.util.List;
import java.util.Map;

@Repository
public interface CityRepository extends CrudRepository<User, Long> {

    @Query(value = "SELECT * FROM empolyee_management.city_list " +
                   "WHERE country_code = :countryCode AND state_code = :stateCode", nativeQuery = true)
    List<Map<String, Object>> findCitiesByCountryAndState(String countryCode, String stateCode);
}