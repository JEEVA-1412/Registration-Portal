package com.example.register.Controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.example.register.Dto.User;
import com.example.register.Service.UserService;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:4200")
public class UserController {

	@Autowired
	private UserService userService;

	@PostMapping("/saveUser")
	public User saveUser(@RequestBody User user) {
		return userService.saveUser(user);
	}

	@GetMapping("/getUser")
	public List<User> getAllUsers() {
		return userService.getAllUsers();
	}

	@GetMapping("/countries")
	public List<Map<String, Object>> getCountries() {
		return userService.getCountries();
	}

	@GetMapping("/states/{countryCode}")
	public List<Map<String, Object>> getStates(@PathVariable String countryCode) {
		return userService.getStatesByCountryCode(countryCode);
	}

	@GetMapping("/cities/{countryCode}/{stateCode}")
	public List<Map<String, Object>> getCities(@PathVariable String countryCode, @PathVariable String stateCode) {
		return userService.getCitiesByCountryAndState(countryCode, stateCode);
	}

	@PutMapping("/updateUser/{id}")
	public ResponseEntity<User> updateUser(@PathVariable Long id, @RequestBody User user) {
		try {
			return ResponseEntity.ok(userService.updateUser(id, user));
		} catch (RuntimeException e) {
			return ResponseEntity.notFound().build();
		}
	}

	@GetMapping("/getUser/{id}")
	public ResponseEntity<User> getUserById(@PathVariable Long id) {
		try {
			User user = userService.getUserById(id);
			return ResponseEntity.ok(user);
		} catch (RuntimeException e) {
			return ResponseEntity.notFound().build();
		}
	}

	@DeleteMapping("/deleteUser/{id}")
	public ResponseEntity<Void> deleteUser(@PathVariable Long id) {
		try {
			userService.deleteUser(id);
			return ResponseEntity.noContent().build();
		} catch (RuntimeException e) {
			return ResponseEntity.notFound().build();
		}
	}
}
