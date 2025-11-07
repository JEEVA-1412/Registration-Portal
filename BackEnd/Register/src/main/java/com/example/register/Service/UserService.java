package com.example.register.Service;

import com.example.register.Dto.User;
import com.example.register.Repository.CityRepository;
import com.example.register.Repository.CountryRepository;
import com.example.register.Repository.StateRepository;
import com.example.register.Repository.UserRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;

@Service
public class UserService {

	private final UserRepository userRepo;
	private final CountryRepository countryRepo;
	private final StateRepository stateRepo;
	private final CityRepository cityRepo;

	public UserService(UserRepository userRepo, CountryRepository countryRepo, StateRepository stateRepo,
			CityRepository cityRepo) {
		this.userRepo = userRepo;
		this.countryRepo = countryRepo;
		this.stateRepo = stateRepo;
		this.cityRepo = cityRepo;
	}

	public User saveUser(User user) {
		return userRepo.save(user);
	}

	public List<User> getAllUsers() {
		return userRepo.findAll();
	}

	public List<Map<String, Object>> getCountries() {
		return countryRepo.findAllCountries();
	}

	public List<Map<String, Object>> getStatesByCountryCode(String countryCode) {
		return stateRepo.findStatesByCountryCode(countryCode);
	}

	public List<Map<String, Object>> getCitiesByCountryAndState(String countryCode, String stateCode) {
		return cityRepo.findCitiesByCountryAndState(countryCode, stateCode);
	}

	public User updateUser(Long id, User updatedUser) {
		return userRepo.findById(id).map(existingUser -> {
			existingUser.setFirstName(updatedUser.getFirstName());
			existingUser.setLastName(updatedUser.getLastName());
			existingUser.setAge(updatedUser.getAge());
			existingUser.setGender(updatedUser.getGender());
			existingUser.setDateOfBirth(updatedUser.getDateOfBirth());
			existingUser.setDateOfJoin(updatedUser.getDateOfJoin());
			existingUser.setDegree(updatedUser.getDegree());
			existingUser.setEmail(updatedUser.getEmail());
			existingUser.setPhone(updatedUser.getPhone());
			existingUser.setAddress(updatedUser.getAddress());
			existingUser.setCity(updatedUser.getCity());
			existingUser.setState(updatedUser.getState());
			existingUser.setCountry(updatedUser.getCountry());
			return userRepo.save(existingUser);
		}).orElseThrow(() -> new RuntimeException("User not found with id " + id));
	}

	public User getUserById(Long id) {
		return userRepo.findById(id).orElseThrow(() -> new RuntimeException("User not found"));
	}

	public void deleteUser(Long id) {
		if (!userRepo.existsById(id)) {
			throw new RuntimeException("User not found with id " + id);
		}
		userRepo.deleteById(id);
	}
}
