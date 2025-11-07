package com.example.register.Repository;

import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;
import com.example.register.Dto.User;

import java.util.List;
import java.util.Map;

@Repository
public interface StateRepository extends CrudRepository<User, Long> {

    @Query(value = "SELECT state_code, state_name FROM empolyee_management.state_list WHERE country_code = :countryCode", nativeQuery = true)
    List<Map<String, Object>> findStatesByCountryCode(String countryCode);
}
